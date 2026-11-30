import fs from 'node:fs'
import path from 'node:path'
import MarkdownIt from 'markdown-it'

const root = path.resolve('src/content')
const markdown = new MarkdownIt({ typographer: true, html: true })
export const routes = [
  'index',
  'lodash',
  'lodash/missing',
  'date-fns',
  'date-fns/missing',
  'momentjs',
  'css',
]
const files = {
  index: 'readme',
  momentjs: 'moment',
  'lodash/missing': 'lodash-missing',
  'date-fns/missing': 'date-fns-missing',
}
const titles = {
  index: '*',
  lodash: 'Lodash',
  'lodash/missing': 'Lodash',
  'date-fns': 'date-fns',
  'date-fns/missing': 'date-fns',
  momentjs: 'Moment.js',
  css: 'Css',
}
export const renderMarkdown = source =>
  source.includes('\n')
    ? markdown.render(source)
    : markdown.renderInline(source)
export const readMarkdown = name =>
  renderMarkdown(fs.readFileSync(path.join(root, `${name}.md`), 'utf8'))
// Keep the original display transformation, including named exports in specs.
export const displaySource = source =>
  source.replace(/(module.)?exports(\.(.+))? = /g, '')
const externalLinks = html =>
  html.replace(
    /<a href="([^#])/gi,
    '<a target="_blank" rel="noopener noreferrer" href="$1',
  )
export const anchor = title => title.replace(/^([0-9]+-)/, '')

const directories = directory =>
  fs
    .readdirSync(directory, { withFileTypes: true })
    .filter(entry => entry.isDirectory())
    .map(entry => entry.name)
    .sort()

function loadMethod(library, section, method) {
  const id = `${library}/${section}/${method}`
  const directory = path.join(root, id)
  const read = file =>
    displaySource(fs.readFileSync(path.join(directory, file), 'utf8'))
  const [description, resources] = readMarkdown(`${id}/notes`).split(
    '<p>Resources:',
  )
  return {
    name: method,
    id,
    notes: externalLinks(description.trim()),
    resources: resources ? `Resources:${resources}` : null,
    variants: [
      { name: library, code: read(`${library}.js`) },
      { name: 'plain js', code: read('vanilla.js') },
    ],
    spec: read('spec.js'),
  }
}

export function loadMethods(library) {
  // Match glob@8's alphabetical ordering without relying on readdir order.
  return directories(path.join(root, library)).map(section => ({
    name: section,
    methods: directories(path.join(root, library, section)).map(method =>
      loadMethod(library, section, method),
    ),
  }))
}

export function loadPage(key) {
  return {
    key,
    title: `You Might Not Need ${titles[key]}`,
    content: readMarkdown(files[key] || key),
    footer: readMarkdown('footer'),
    sections: ['lodash', 'date-fns'].includes(key) ? loadMethods(key) : [],
  }
}
