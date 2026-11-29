import { createHighlighter } from 'shiki'
import MarkdownIt from 'markdown-it'
const linkifier = new MarkdownIt().linkify

// Match the previous xcode/hybrid palettes without fetching a browser stylesheet.
const theme = (name, type, colors) => ({
  name,
  type,
  colors: { 'editor.background': colors.bg, 'editor.foreground': colors.fg },
  tokenColors: [
    { scope: ['comment'], settings: { foreground: colors.comment } },
    { scope: ['keyword', 'storage'], settings: { foreground: colors.keyword } },
    { scope: ['string'], settings: { foreground: colors.string } },
    {
      scope: ['constant.numeric', 'constant.language'],
      settings: { foreground: colors.number },
    },
    {
      scope: ['entity.name.function', 'support.function'],
      settings: { foreground: colors.function },
    },
  ],
})
const highlighter = await createHighlighter({
  langs: ['javascript'],
  themes: [
    theme('original-light', 'light', {
      bg: '#f0f0f0',
      fg: '#000000',
      comment: '#007400',
      keyword: '#aa0d91',
      string: '#c41a16',
      number: '#1c00cf',
      function: '#000000',
    }),
    theme('original-dark', 'dark', {
      bg: '#282c34',
      fg: '#c5c8c6',
      comment: '#707880',
      keyword: '#b294bb',
      string: '#b5bd68',
      number: '#f08d49',
      function: '#81a2be',
    }),
  ],
})
// Shared classes avoid repeating dual-theme inline styles on every code token.
const lightColors = ['000000', '007400', 'aa0d91', 'c41a16', '1c00cf']
const darkColors = ['c5c8c6', '707880', 'b294bb', 'b5bd68', 'f08d49', '81a2be']
export const highlightStyles = lightColors
  .flatMap((light, lightIndex) =>
    darkColors.map(
      (dark, darkIndex) =>
        `.shiki .s${lightIndex}${darkIndex}{color:#${light};--shiki-dark:#${dark}}`
    )
  )
  .join('\n')
const classes = {
  pre(node) {
    delete node.properties.style
  },
  span(node) {
    const style = node.properties.style
    const colors =
      typeof style === 'string' &&
      style.match(/^color:#([a-f0-9]+);--shiki-dark:#([a-f0-9]+)$/i)
    if (!colors) return
    node.properties.class = `s${lightColors.indexOf(
      colors[1].toLowerCase()
    )}${darkColors.indexOf(colors[2].toLowerCase())}`
    delete node.properties.style
  },
}
export function highlight(source) {
  return highlighter
    .codeToHtml(source, {
      lang: 'javascript',
      themes: { light: 'original-light', dark: 'original-dark' },
      transformers: [classes],
    })
    .replace(/>([^<]+)</g, (html, text) => {
      const links = linkifier.match(text)
      if (!links) return html
      let position = 0
      let output = '>'
      for (const link of links) {
        output +=
          text.slice(position, link.index) +
          `<a href="${link.url}" target="_blank" rel="noopener noreferrer">${link.text}</a>`
        position = link.lastIndex
      }
      return output + text.slice(position) + '<'
    })
}
