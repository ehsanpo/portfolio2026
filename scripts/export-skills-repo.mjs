import fs from 'node:fs';
import path from 'node:path';
import { homedir } from 'node:os';
import { randomUUID } from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { deflateRawSync } from 'node:zlib';

const repo = 'ehsanpo/ai-skills';
const root = fileURLToPath(new URL('../', import.meta.url));
const swarm = process.env.SWARM0_ROOT || path.join(homedir(), '.swarm0');
const custom = process.env.CUSTOM_SKILLS_ROOT || path.join(homedir(), '.gemini', 'config', 'skills');
const publicDir = path.join(root, 'public');
const output = new Map();
const roles = {
  lenny: 'orchestrator', rebecca: 'ux-designer', ida: 'copywriter',
  andreas: 'backend-lead', fredrik: 'security-engineer', jony: 'frontend-lead',
  luong: 'creative', martin: 'art-director', david: 'frontend-intern',
  esi: 'fullstack-architect',
};
const bundleNames = ['IDENTITY.md', 'SOUL.md', 'AGENTS.md', 'Skills.md', 'Instruction.md', 'system.md'];
const promptSlugs = new Map([
  ['blogWriter.md', 'blog-writer'], ['Book Summery.md', 'book-summary'],
  ['Cover Letter Job-Specific Generator.md', 'cover-letter-generator'],
  ['PortfolioWriter.md', 'portfolio-writer'], ['ProductLuncher.md', 'product-launcher'],
  ['ProductWriter.md', 'product-writer'], ['Resume Review & Rewrite Agent.md', 'resume-review-agent'],
]);
const designSkills = new Set([
  'apple-design', 'colorfigures', 'data-viz', 'design-md', 'editorial-schematics',
  'iso-glow', 'page-mascot', 'react-color-system-engine',
]);
const safeSlug = /^[a-z0-9]+(?:-[a-z0-9]+)*$/;
const email = /[a-z0-9.!#$%&'*+/=?^_`{|}~-]+(?:@|%40)[a-z0-9-]+(?:\.[a-z0-9-]+)+/gi;
const homePath = /(?:[a-z]:[\\/](?:Users|Documents and Settings)[\\/][^\\/\s`"'<>]+|\/(?:Users|home)\/[^/\s`"'<>]+)(?:[\\/][^\s`"'<>|)\]}]*)?/gi;
const privateKey = /-----BEGIN [A-Z ]*PRIVATE KEY-----[\s\S]*?-----END [A-Z ]*PRIVATE KEY-----/g;
const credential = /\b(?:gh[pousr]_[a-z\d]{20,}|github_pat_[a-z\d_]{20,}|(?:AKIA|ASIA)[A-Z\d]{16}|xox[baprs]-[a-z\d-]{10,}|(?:sk|rk)_(?:live|test)_[a-z\d]{12,}|sk-(?:[a-z\d_-]{20,})|AIza[a-z\d_-]{35}|eyJ[a-z\d_-]{5,}\.[a-z\d_-]{5,}\.[a-z\d_-]{5,})\b/gi;
const credentialAssignment = /\b((?:[a-z][a-z\d_]*[_-])?(?:api[_-]?key|access[_-]?token|auth[_-]?token|client[_-]?secret|secret[_-]?key|password)\b["']?\s*[:=]\s*["']?)([a-z\d][a-z\d+/_=@.%!$&*-]{7,})/gi;
const bearer = /\b(Bearer\s+)[a-z\d._~+/-]{16,}={0,2}/gi;
const urlAuth = /(\b[a-z][a-z\d+.-]*:\/\/)[^\s/?#@:]+:[^\s/?#@]+@/gi;

function sanitize(text) {
  return text.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n')
    .replace(homePath, (match) => {
      const relative = match.replace(/\\/g, '/');
      const index = relative.toLowerCase().indexOf('/.swarm0/');
      if (index >= 0) return `~/.swarm0/${relative.slice(index + '/.swarm0/'.length)}`;
      if (relative.toLowerCase().endsWith('/.swarm0')) return '~/.swarm0/';
      const customIndex = relative.toLowerCase().indexOf('/.gemini/config/skills/');
      if (customIndex >= 0) return `~/.gemini/config/skills/${relative.slice(customIndex + '/.gemini/config/skills/'.length)}`;
      return '~/.swarm0/';
    })
    .replace(privateKey, '[redacted private key]')
    .replace(urlAuth, '$1')
    .replace(email, '[redacted email]')
    .replace(credential, '[redacted credential]')
    .replace(credentialAssignment, '$1[redacted credential]')
    .replace(bearer, '$1[redacted credential]');
}

function scan(text, label) {
  const normalized = text.replace(/%2f/gi, '/').replace(/%5c/gi, '\\').replace(/%3a/gi, ':').replace(/\\+/g, '\\');
  for (const [kind, pattern] of Object.entries({ homePath, email, credential, credentialAssignment, bearer, urlAuth,
    privateKeyMarker: /-----BEGIN [A-Z ]*PRIVATE KEY-----/,
  })) {
    pattern.lastIndex = 0;
    if (pattern.test(normalized)) throw new Error(`Sensitive ${kind} in ${label}; export halted`);
  }
}

function sourceFile(dir, name) {
  const file = path.join(dir, name);
  const stat = fs.lstatSync(file);
  if (!stat.isFile() || stat.nlink !== 1) throw new Error(`Expected regular source file: ${name}`);
  return fs.readFileSync(file, 'utf8');
}

function sourceFolder(dir, name) {
  const folder = path.join(dir, name);
  if (!fs.lstatSync(folder).isDirectory()) throw new Error(`Expected directory: ${name}`);
  return folder;
}

function stageText(relativePath, text) {
  scan(text, relativePath);
  const bytes = Buffer.from(text);
  output.set(path.join(publicDir, relativePath), bytes);
  return bytes;
}

function metadata(text) {
  const match = /^---\n([\s\S]*?)\n---[ \t]*(?:\n|$)/.exec(text);
  if (!match) return { fields: {}, body: text.trim() };
  const fields = {};
  for (const field of ['title', 'name', 'description', 'tags']) {
    const value = new RegExp(`^${field}:[ \\t]*(.*)$`, 'm').exec(match[1])?.[1].trim();
    if (value === undefined) continue;
    if (value.startsWith('"') || value.startsWith('[')) fields[field] = JSON.parse(value);
    else if (value.startsWith("'") && value.endsWith("'")) fields[field] = value.slice(1, -1).replace(/''/g, "'");
    else fields[field] = value;
  }
  return { fields, body: text.slice(match[0].length).trim() };
}

function titleFromBody(body, slug) {
  const heading = /^# ([^\n]+)$/m.exec(body)?.[1];
  return heading || slug.split('-').map((word) => word[0].toUpperCase() + word.slice(1)).join(' ');
}

function categoryFor(source, slug) {
  if (source === 'swarm0') return 'SWARM0 Core';
  if (source === 'prompt') return 'Prompt Library';
  if (/^antislop(?:-|$)/.test(slug)) return 'Antislop';
  return designSkills.has(slug) ? 'Design & Visual' : 'Engineering';
}

function collectSkills() {
  const skills = new Map();
  function record(slug, source, raw) {
    if (!safeSlug.test(slug) || slug === 'agents') throw new Error(`Invalid skill slug: ${slug}`);
    if (skills.has(slug)) return;
    const { fields, body } = metadata(raw.replace(/^\uFEFF/, '').replace(/\r\n?/g, '\n'));
    if (source !== 'prompt' && fields.name !== slug) throw new Error(`Skill name mismatch: ${slug}`);
    const title = sanitize(fields.title || titleFromBody(body, slug));
    if (typeof fields.description !== 'string' || !fields.description.trim()) throw new Error(`Missing skill description: ${slug}`);
    const description = sanitize(fields.description);
    const tags = Array.isArray(fields.tags) ? fields.tags.map((tag) => sanitize(tag)) : [];
    const downloadPath = `skills/${slug}/SKILL.md`;
    const document = source === 'prompt'
      ? `---\nname: ${slug}\ndescription: ${JSON.stringify(description)}\n---\n\n# ${title}\n\n${sanitize(body)}\n`
      : sanitize(raw);
    stageText(downloadPath, document);
    skills.set(slug, { slug, title, description, category: categoryFor(source, slug), source, tags, downloadPath });
  }

  for (const [source, dir] of [['swarm0', sourceFolder(swarm, 'skills')], ['custom', custom]]) {
    for (const entry of fs.readdirSync(dir, { withFileTypes: true }).sort((a, b) => a.name.localeCompare(b.name))) {
      if (!entry.isDirectory() || entry.name.startsWith('.')) continue;
      const skillDir = path.join(dir, entry.name);
      if (fs.existsSync(path.join(skillDir, 'SKILL.md'))) record(entry.name, source, sourceFile(skillDir, 'SKILL.md'));
    }
  }
  const prompts = path.join(root, 'src', 'content', 'prompt');
  for (const name of fs.readdirSync(prompts).filter((entry) => entry.endsWith('.md')).sort()) {
    const slug = promptSlugs.get(name) || name.slice(0, -3).toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');
    record(slug, 'prompt', sourceFile(prompts, name));
  }
  return [...skills.values()];
}

function identityField(document, field) {
  const line = new RegExp(`^- ${field}: (.+)$`, 'm').exec(document)?.[1].trim();
  if (!line) throw new Error(`Missing agent identity field: ${field}`);
  return line.replace(/`([^`]+)`/g, '$1');
}

function assignedSkills(document, knownSlugs) {
  const names = new Set();
  for (const row of document.matchAll(/^- \*\*(.+?)\*\*/gm)) {
    for (const code of row[1].matchAll(/`([a-z0-9-]+)`/g)) {
      if (knownSlugs.has(code[1])) names.add(code[1]);
    }
  }
  return [...names];
}

function collectAgents(skills) {
  const knownSlugs = new Set(skills.map((skill) => skill.slug));
  const agentDir = sourceFolder(swarm, 'agents');
  const roleDir = sourceFolder(swarm, 'roles');
  const allEntries = [];
  const agents = Object.entries(roles).map(([slug, roleFile]) => {
    const dir = sourceFolder(agentDir, slug);
    const role = sourceFile(roleDir, `${roleFile}.md`);
    const documents = new Map(bundleNames.map((name) => [name, sourceFile(dir, name)]));
    documents.set('role.md', role);
    const files = [];
    const entries = [];
    for (const [name, raw] of documents) {
      const relative = `skills/agents/${slug}/${name}`;
      const content = sanitize(raw);
      // System ledgers are project memory even when embedded in an allowlisted file.
      const cleaned = name === 'system.md' ? content.replace(/^## .*\bLedger\b[\s\S]*$/im, '').trimEnd() + '\n' : content;
      const data = stageText(relative, cleaned);
      entries.push([name, data]);
      allEntries.push([`${slug}/${name}`, data]);
      files.push({ name, path: relative });
    }
    const downloadPath = `skills/agents/${slug}.zip`;
    output.set(path.join(publicDir, downloadPath), zip(entries));
    const identity = sanitize(documents.get('IDENTITY.md'));
    const assigned = assignedSkills(documents.get('Skills.md'), knownSlugs);
    if (!assigned.length) throw new Error(`No exported skill links for ${slug}`);
    return {
      slug, name: identityField(identity, 'Name'), role: identityField(identity, 'Role archetype'),
      description: identityField(identity, 'Background'), skills: assigned, downloadPath, files,
    };
  });
  const allAgentsDownloadPath = 'skills/agents/swarm0-all-agents.zip';
  output.set(path.join(publicDir, allAgentsDownloadPath), zip(allEntries));
  return { agents, allAgentsDownloadPath };
}

function crc32(data) {
  let crc = 0xffffffff;
  for (const byte of data) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit++) crc = (crc >>> 1) ^ (0xedb88320 & -(crc & 1));
  }
  return (crc ^ 0xffffffff) >>> 0;
}

function zip(entries) {
  const localRecords = [];
  const centralRecords = [];
  let offset = 0;
  for (const [name, data] of entries) {
    const filename = Buffer.from(name);
    const compressed = deflateRawSync(data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0x0800, 6);
    local.writeUInt16LE(8, 8);
    local.writeUInt16LE(33, 12); // DOS epoch makes generated archives reproducible.
    local.writeUInt32LE(crc32(data), 14);
    local.writeUInt32LE(compressed.length, 18);
    local.writeUInt32LE(data.length, 22);
    local.writeUInt16LE(filename.length, 26);
    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    local.copy(central, 6, 4, 28);
    central.writeUInt32LE(offset, 42);
    localRecords.push(local, filename, compressed);
    centralRecords.push(central, filename);
    offset += local.length + filename.length + compressed.length;
  }
  const directory = Buffer.concat(centralRecords);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(entries.length, 8);
  end.writeUInt16LE(entries.length, 10);
  end.writeUInt32LE(directory.length, 12);
  end.writeUInt32LE(offset, 16);
  return Buffer.concat([...localRecords, directory, end]);
}

function assignmentsFile() {
  let raw;
  try {
    raw = sourceFile(swarm, 'assignments.json');
  } catch (error) {
    if (error.code === 'ENOENT') return null;
    throw error;
  }
  const assignments = JSON.parse(raw.replace(/^\uFEFF/, ''));
  if (!assignments || Array.isArray(assignments) || typeof assignments !== 'object') throw new Error('Invalid SWARM0 assignments');
  for (const [agent, values] of Object.entries(assignments)) {
    if (!Object.hasOwn(roles, agent) || !Array.isArray(values) || !values.every((value) => typeof value === 'string')) {
      throw new Error('Invalid SWARM0 assignment entry');
    }
  }
  const relative = 'skills/agents/assignments.json';
  stageText(relative, JSON.stringify(Object.fromEntries(Object.entries(assignments).map(([agent, values]) => [agent, values.map(sanitize)])), null, 2) + '\n');
  return relative;
}

function atomicWrite(target, content) {
  fs.mkdirSync(path.dirname(target), { recursive: true });
  const temporary = `${target}.${randomUUID()}.tmp`;
  try {
    fs.writeFileSync(temporary, content, { flag: 'wx' });
    fs.renameSync(temporary, target);
  } finally {
    fs.rmSync(temporary, { force: true });
  }
}

const skills = collectSkills();
const { agents, allAgentsDownloadPath } = collectAgents(skills);
const assignmentsPath = assignmentsFile();
const readmePath = 'skills/README.md';
const readme = [
  '# AI Skills Hub', '',
  `Repository: [${repo}](https://github.com/${repo})`, '',
  '## Skills', '',
  ...skills.map(({ slug, category }) => `- [${slug}](${slug}/SKILL.md) · ${category}`), '',
  '## Agents', '',
  ...agents.map(({ slug, name }) => `- [${name}](agents/${slug}.zip)`),
  '- [All SWARM0 agents](agents/swarm0-all-agents.zip)', '',
].join('\n');
stageText(readmePath, readme);
const manifest = { generatedAt: new Date().toISOString(), repo, agents, skills, extras: { allAgentsDownloadPath, readmePath, assignmentsPath } };
const json = JSON.stringify(manifest, null, 2) + '\n';
scan(json, 'AI ecosystem manifest');
for (const [target, content] of output) atomicWrite(target, content);
atomicWrite(path.join(root, 'src', 'data', 'ai-ecosystem.json'), json);
console.log(`Exported ${skills.length} skills, ${agents.length} agents, and ${agents.length + 1} ZIPs. Root assignments: ${assignmentsPath ?? 'absent'}.`);
