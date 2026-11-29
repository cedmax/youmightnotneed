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
    '<a target="_blank" rel="noopener noreferrer" href="$1'
  )
export const anchor = title => title.replace(/^([0-9]+-)/, '')

export function loadMethods(library) {
  // glob@8 used alphabetical ordering. Sort explicitly instead of relying on readdir order.
  return fs
    .readdirSync(path.join(root, library))
    .sort()
    .flatMap(section => {
      const directory = path.join(root, library, section)
      if (!fs.statSync(directory).isDirectory()) return []
      const methods = fs
        .readdirSync(directory)
        .sort()
        .map(method => {
          const directory = path.join(root, library, section, method)
          const read = name =>
            fs.readFileSync(path.join(directory, name), 'utf8')
          const [description, resources] = readMarkdown(
            `${library}/${section}/${method}/notes`
          ).split('<p>Resources:')
          return {
            name: method,
            id: `${library}/${section}/${method}`,
            notes: externalLinks(description.trim()),
            resources: resources ? `Resources:${resources}` : null,
            variants: [library, 'plain js'].map(name => ({
              name,
              code: displaySource(
                read(name === 'plain js' ? 'vanilla.js' : `${library}.js`)
              ),
            })),
            spec: displaySource(read('spec.js')),
          }
        })
      return [{ name: section, methods }]
    })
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
