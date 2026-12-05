import { mkdirSync, readFileSync, readdirSync, writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'

const root = resolve(import.meta.dir, '..')
const plugin = resolve(root, 'plugins/rpi')
const references = resolve(plugin, 'skills/rpi/references')
const checking = process.argv.includes('--check')

function templates(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap(entry => {
    const path = resolve(directory, entry.name)
    return entry.isDirectory() ? templates(path) : /final_answer.*[.]md$/.test(entry.name) ? [path] : []
  })
}

for (const path of templates(references)) {
  const content = readFileSync(path, 'utf8')
  const normalized = content.replaceAll('/rpi ', '<rpi-invocation> ')
  if (checking) {
    if (content !== normalized) throw new Error(`Host-specific invocation in ${path}`)
  } else if (content !== normalized) {
    writeFileSync(path, normalized)
  }
}

const pairs: [string, string][] = [
  ['research-questions', 'research_questions_template.md'],
  ['design-discussion', 'design_discussion_template.md'],
  ['prd', 'prd_template.md'],
  ['tdd', 'tdd_template.md'],
  ['structure-outline', 'structure_outline_template.md'],
].map(([phase, file]) => [
  resolve(references, `create-${phase}/references/${file}`),
  resolve(references, `iterate-${phase}/references/${file}`),
])

for (const [phase, files] of [
  ['design-discussion', ['design_discussion_final_answer.md', 'design_discussion_final_answer_resolved.md']],
  ['prd', ['prd_final_answer_resolved.md']],
  ['tdd', ['tdd_final_answer_resolved.md']],
] as [string, string[]][]) {
  for (const file of files) {
    pairs.push([
      resolve(references, `create-${phase}/references/${file}`),
      resolve(references, `iterate-${phase}/references/${file}`),
    ])
  }
}

const piTools = {
  'codebase-locator': 'tools: grep, find, ls, bash',
  'codebase-analyzer': 'tools: read, grep, find, ls, bash',
  'codebase-pattern-finder': 'tools: read, grep, find, ls, bash',
  'web-search-researcher': 'excludeTools: edit, write',
  'outline-implementer-agent': 'tools: read, edit, write, grep, find, ls, bash',
}

function sync(target: string, content: string) {
  if (checking) {
    if (readFileSync(target, 'utf8') !== content) throw new Error(`Reference differs: ${target}`)
  } else {
    mkdirSync(dirname(target), { recursive: true })
    writeFileSync(target, content)
  }
}

for (const [source, target] of pairs) sync(target, readFileSync(source, 'utf8'))

for (const [name, tools] of Object.entries(piTools)) {
  const source = readFileSync(resolve(plugin, `agents/${name}.md`), 'utf8')
  sync(resolve(references, `subagents/${name}.md`), source)

  const [, frontmatter, prompt] = source.split(/^---\n/m, 3)
  const { description } = Bun.YAML.parse(frontmatter) as { description: string }
  const pi = [
    '---',
    `name: ${name}`,
    `description: ${JSON.stringify(description)}`,
    tools,
    'inheritProjectContext: true',
    'skills: rpi',
    'skillPath: ../skills/rpi/SKILL.md',
    '---',
    prompt,
  ].join('\n')
  sync(resolve(plugin, `sub-agents/${name}.md`), pi)
}

console.log(`RPI references and Pi subagents ${checking ? 'verified' : 'synced'}`)
