// Mechanical checks for the assertions in adl/skills-repo.adl.
// Run with `bun run check`. Exits 1 and lists every failure.

import { existsSync, lstatSync, readdirSync, readFileSync } from "node:fs";
import { join, relative, resolve, sep } from "node:path";
import { parseDocument } from "yaml";

const ROOT = resolve(import.meta.dir, "..");
const SKILLS_DIR = join(ROOT, "skills");

// Agent Skills spec fields, plus the one extra key ADR 0003 accepts (ADL: Portability).
const ALLOWED_FIELDS = new Set([
  "name",
  "description",
  "license",
  "compatibility",
  "metadata",
  "allowed-tools",
  "disable-model-invocation",
]);
const NAME_PATTERN = /^[a-z0-9]+(-[a-z0-9]+)*$/;
const SKILL_MENTION = /Skill tool/;
const SKILL_CALL = /Call the Skill tool with "([a-z0-9-]+)"\./g;

// Naming data (ADL: Naming).
const NAMING = JSON.parse(readFileSync(join(ROOT, "scripts", "naming.json"), "utf8")) as {
  maxLength: number;
  maxSegments: number;
  domains: string[];
  plainNames: string[];
  denyList: string[];
};
const DENIED = new Set(NAMING.denyList);

const failures: string[] = [];
const fail = (where: string, message: string) =>
  failures.push(`${relative(ROOT, where) || "."}: ${message}`);

for (const plain of NAMING.plainNames) {
  if (DENIED.has(plain)) fail(join(ROOT, "scripts", "naming.json"), `plain name "${plain}" is on the deny-list`);
}

function parseYaml(path: string, text: string): unknown {
  const doc = parseDocument(text);
  for (const error of doc.errors) fail(path, `YAML: ${error.message}`);
  return doc.errors.length ? undefined : doc.toJS();
}

function readFrontmatter(path: string): Record<string, unknown> | undefined {
  const match = readFileSync(path, "utf8").replace(/\r\n/g, "\n").match(/^---\n([\s\S]*?)\n---(\n|$)/);
  if (!match) {
    fail(path, "missing YAML frontmatter");
    return undefined;
  }
  const data = parseYaml(path, match[1]);
  if (!data || typeof data !== "object" || Array.isArray(data)) {
    if (data !== undefined) fail(path, "frontmatter is not a mapping");
    return undefined;
  }
  return data as Record<string, unknown>;
}

function walk(dir: string): string[] {
  return readdirSync(dir).flatMap((entry) => {
    const path = join(dir, entry);
    const stat = lstatSync(path);
    if (stat.isSymbolicLink()) {
      fail(path, "symlink inside skills/ (Codex drops symlinks, ADL: Structural assertions)");
      return [];
    }
    return stat.isDirectory() ? walk(path) : [path];
  });
}

function checkNaming(where: string, name: string) {
  const segments = name.split("-");
  if (name.length > NAMING.maxLength) fail(where, `name exceeds ${NAMING.maxLength} characters`);
  if (segments.length > NAMING.maxSegments) fail(where, `name exceeds ${NAMING.maxSegments} segments`);
  const domainName = segments.length >= 2 && NAMING.domains.includes(segments[0]);
  if (!domainName && !NAMING.plainNames.includes(name)) {
    fail(where, `name must be <domain>-<rest> with a domain from scripts/naming.json (${NAMING.domains.join(", ")}), or an allowlisted plain name`);
  }
  if (DENIED.has(name)) fail(where, `name "${name}" is a built-in command or bundled skill in some agent`);
  if (/claude|anthropic/.test(name)) fail(where, `name must not contain "claude" or "anthropic"`);
}

type Skill = { name: string; dir: string; userInvoked: boolean; files: string[] };

function loadSkill(dir: string): Skill | undefined {
  const name = dir.split(sep).pop()!;
  const skillFile = join(dir, "SKILL.md");
  const files = walk(dir);
  if (!existsSync(skillFile)) {
    fail(dir, "skill directory has no SKILL.md (nested skills are not discovered, ADL: Structural assertions)");
    return undefined;
  }
  const fm = readFrontmatter(skillFile);
  if (!fm) return undefined;

  for (const key of Object.keys(fm)) {
    if (!ALLOWED_FIELDS.has(key)) fail(skillFile, `frontmatter field "${key}" is not portable`);
  }
  if (fm.name !== name) fail(skillFile, `name "${fm.name}" must equal directory name "${name}"`);
  if (typeof fm.name !== "string" || !NAME_PATTERN.test(fm.name) || fm.name.length > 64) {
    fail(skillFile, "name must be 1-64 chars of [a-z0-9] separated by single hyphens");
  }
  checkNaming(skillFile, name);
  if (typeof fm.description !== "string" || !fm.description.trim()) {
    fail(skillFile, "description is required");
  } else if (fm.description.length > 1024) {
    fail(skillFile, "description exceeds 1024 characters");
  }
  if (fm.metadata !== undefined) {
    const ok =
      typeof fm.metadata === "object" &&
      fm.metadata !== null &&
      !Array.isArray(fm.metadata) &&
      Object.values(fm.metadata).every((v) => typeof v === "string");
    if (!ok) fail(skillFile, "metadata must map strings to strings");
  }
  const dmi = fm["disable-model-invocation"];
  if (dmi !== undefined && typeof dmi !== "boolean") {
    fail(skillFile, "disable-model-invocation must be a boolean");
  }
  const userInvoked = dmi === true;

  // ADL: Invocation parity.
  const openaiFile = join(dir, "agents", "openai.yaml");
  let implicit: unknown;
  if (existsSync(openaiFile)) {
    const data = parseYaml(openaiFile, readFileSync(openaiFile, "utf8")) as
      | { policy?: { allow_implicit_invocation?: unknown } }
      | undefined;
    implicit = data?.policy?.allow_implicit_invocation;
  }
  if (userInvoked && implicit !== false) {
    fail(dir, "user-invoked skill needs agents/openai.yaml with policy.allow_implicit_invocation: false");
  }
  if (!userInvoked && implicit === false) {
    fail(dir, "agents/openai.yaml blocks implicit invocation but SKILL.md does not set disable-model-invocation: true");
  }

  return { name, dir, userInvoked, files };
}

function checkComposition(skills: Skill[]) {
  const byName = new Map(skills.map((s) => [s.name, s]));
  for (const skill of skills) {
    for (const file of skill.files.filter((f) => f.endsWith(".md"))) {
      const text = readFileSync(file, "utf8");

      // No file references into another skill's directory.
      for (const [, target] of text.matchAll(/\]\(([^)#\s]+)/g)) {
        if (/^[a-z]+:/.test(target)) continue;
        const resolved = resolve(join(file, ".."), target);
        if (resolved.startsWith(SKILLS_DIR + sep) && !resolved.startsWith(skill.dir + sep)) {
          fail(file, `links into another skill: ${target} (call it by name instead)`);
        }
      }

      // Skill calls use the exact sentence and target model-invoked skills of this catalog.
      for (const line of text.split("\n").filter((l) => SKILL_MENTION.test(l))) {
        const calls = [...line.matchAll(SKILL_CALL)];
        if (!calls.length) {
          fail(file, `mentions the Skill tool without the sentence: Call the Skill tool with "<name>".`);
        }
        for (const [, called] of calls) {
          const target = byName.get(called);
          if (!target) fail(file, `calls "${called}", which is not a skill in this catalog`);
          else if (target.userInvoked) fail(file, `calls user-invoked skill "${called}"; only a human can start it`);
        }
      }

      // References run one way: a model-invoked skill never names a user-invoked one.
      if (!skill.userInvoked) {
        for (const other of skills.filter((s) => s.userInvoked)) {
          if (new RegExp(`(^|[^a-z0-9-])${other.name}([^a-z0-9-]|$)`, "m").test(text)) {
            fail(file, `model-invoked skill names user-invoked skill "${other.name}"; references run from orchestrator to primitive only`);
          }
        }
      }
    }
  }
}

function readJson(path: string): Record<string, unknown> | undefined {
  if (!existsSync(path)) {
    fail(path, "missing");
    return undefined;
  }
  try {
    return JSON.parse(readFileSync(path, "utf8"));
  } catch (error) {
    fail(path, `invalid JSON: ${(error as Error).message}`);
    return undefined;
  }
}

function checkManifests() {
  const pluginFile = join(ROOT, ".claude-plugin", "plugin.json");
  const marketFile = join(ROOT, ".claude-plugin", "marketplace.json");
  const plugin = readJson(pluginFile);
  const market = readJson(marketFile);
  const pkg = readJson(join(ROOT, "package.json"));

  if (plugin && "skills" in plugin) {
    fail(pluginFile, `remove "skills": both agents default to skills/, and Codex replaces that default (ADL: Plugin manifests)`);
  }
  if (market) {
    if (typeof market.name !== "string" || market.name.includes(".")) {
      fail(marketFile, "marketplace name must be a string without dots (Codex rejects dots)");
    }
    const entries = Array.isArray(market.plugins) ? market.plugins : [];
    const self = entries.find((p: { source?: unknown }) => p?.source === "./");
    if (!self) fail(marketFile, 'needs a plugin entry with "source": "./"');
    else if (plugin && self.name !== plugin.name) {
      fail(marketFile, `plugin entry name "${self.name}" must equal plugin.json name "${plugin.name}"`);
    }
  }
  if (market && Array.isArray(market.plugins) && market.plugins.some((p: object) => p && "version" in p)) {
    fail(marketFile, "the marketplace entry sets no version (ADR 0004)");
  }
  if (plugin?.version !== undefined && plugin.version !== pkg?.version) {
    fail(pluginFile, `version ${plugin.version} needs the same version in package.json`);
  }

  const manifestDir = join(ROOT, ".claude-plugin");
  const extra = readdirSync(manifestDir).filter((f) => !["plugin.json", "marketplace.json"].includes(f));
  for (const f of extra) fail(join(manifestDir, f), "Plugin Manifests hold exactly plugin.json and marketplace.json");
  if (existsSync(join(ROOT, ".codex-plugin"))) {
    fail(join(ROOT, ".codex-plugin"), "Codex reads .claude-plugin; a second manifest drifts (ADR 0002)");
  }
}

if (!existsSync(SKILLS_DIR)) {
  console.error("skills/ is missing");
  process.exit(1);
}
const entries = readdirSync(SKILLS_DIR)
  .filter((e) => !e.startsWith("."))
  .map((e) => join(SKILLS_DIR, e));
const skills: Skill[] = [];
for (const path of entries) {
  const stat = lstatSync(path);
  if (stat.isSymbolicLink()) fail(path, "symlink inside skills/ (Codex drops symlinks, ADL: Structural assertions)");
  else if (!stat.isDirectory()) fail(path, "skills/ holds only skill directories");
  else {
    const skill = loadSkill(path);
    if (skill) skills.push(skill);
  }
}
checkComposition(skills);
checkManifests();

if (failures.length) {
  console.error(`${failures.length} check(s) failed:\n` + failures.map((f) => `  ${f}`).join("\n"));
  process.exit(1);
}
console.log(`ok: ${skills.length} skill(s) pass every check`);
