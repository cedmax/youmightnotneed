import assert from 'node:assert/strict'
import fs from 'node:fs'
import { load } from 'cheerio'
import { routes, loadPage, anchor } from '../src/helpers/content.mjs'
const sandboxes = JSON.parse(fs.readFileSync('src/code-sandbox.json', 'utf8'))

let count = 0
for (const route of routes) {
  const page = loadPage(route)
  const $ = load(
    fs.readFileSync(`dist/${route === 'index' ? 'index' : route}.html`, 'utf8')
  )
  assert.equal($('title').text(), page.title)
  assert.equal(
    $('main > .content').html().trim(),
    load(page.content)('body').html().trim()
  )
  assert.equal(
    $('meta[property="og:image"]').attr('content'),
    `${(process.env.URL || 'https://youmightnotneed.com').replace(
      'http://',
      'https://'
    )}/share.jpg`
  )
  assert.equal($('html').attr('lang'), 'en')
  assert.equal(
    $('.method').length,
    page.sections.reduce((total, section) => total + section.methods.length, 0)
  )
  for (const section of page.sections) {
    assert.equal($(`h2 a[id="${anchor(section.name)}"]`).length, 1)
    for (const method of section.methods) {
      count++
      assert.equal($(`h3 a[id="${method.name}"]`).length, 1)
      const article = $(`article[data-method="${method.name}"]`)
      assert.equal(
        article.find('.notes').html().trim(),
        load(method.notes)('body').html().trim()
      )
      for (const [index, variant] of method.variants.entries()) {
        assert.equal(
          article.find('.variant pre code').eq(index).text(),
          variant.code.replace('\n// => check the tests for more details', '')
        )
      }
      assert.equal(article.find('.tests pre code').text(), method.spec)
      assert.equal(
        article.find('.sandbox-link').attr('href'),
        sandboxes[method.id]
      )
    }
  }
}
assert.ok(fs.existsSync('dist/404.html'))
for (const file of fs.readdirSync('public'))
  assert.deepEqual(
    fs.readFileSync(`dist/${file}`),
    fs.readFileSync(`public/${file}`)
  )
const sitemap = load(fs.readFileSync('dist/sitemap.xml', 'utf8'), {
  xmlMode: true,
})
assert.equal(sitemap('url').length, routes.length)
console.log(
  `Verified ${routes.length} public routes, ${count} implementations, code/spec text, anchors, metadata, sandbox links, sitemap and public assets.`
)
