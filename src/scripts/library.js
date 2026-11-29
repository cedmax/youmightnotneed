const library = document.querySelector('.library')
const methods = [...library.querySelectorAll('.method')]
const rows = [...library.querySelectorAll('.row')]
const showTests = document.querySelector('#showTests')
document.querySelector('.controls').hidden = false
for (const button of library.querySelectorAll('.test-hint'))
  button.hidden = false

// Match the original case-insensitive prefix search; do not trim the input.
document.querySelector('#search').addEventListener('input', event => {
  const value = event.target.value.toLowerCase()
  for (const method of methods)
    method.hidden = !method.dataset.method.toLowerCase().startsWith(value)
  let visible = 0
  for (const row of rows) {
    row.hidden = !row.querySelector('.method:not([hidden])')
    if (!row.hidden) row.classList.toggle('alternate', ++visible % 2 === 1)
  }
})
showTests.addEventListener('change', () => {
  library.classList.toggle('show-all-tests', showTests.checked)
  for (const button of library.querySelectorAll('[data-tests-for]')) {
    button.setAttribute(
      'aria-expanded',
      String(
        showTests.checked ||
          button.closest('.method').classList.contains('show-test')
      )
    )
  }
})
library.addEventListener('click', event => {
  const button = event.target.closest('[data-tests-for]')
  if (!button) return
  const method = button.closest('.method')
  method.classList.add('show-test')
  button.setAttribute('aria-expanded', 'true')
})
for (const button of library.querySelectorAll('[data-tests-for]')) {
  button.setAttribute('aria-controls', `tests-${button.dataset.testsFor}`)
  button.setAttribute('aria-expanded', 'false')
}
for (const [index, row] of rows.entries())
  row.classList.toggle('alternate', index % 2 === 0)
library.addEventListener('copy', event => {
  if (!event.target.closest('.vanilla') || !event.clipboardData) return
  event.clipboardData.setData(
    'text/plain',
    `// WARNING: This is not a drop in replacement solution and
// it might not work for some edge cases. Test your code!${' '}
${window.getSelection().toString()}`
  )
  event.preventDefault()
})

const dialog = document.querySelector('#sandbox-dialog')
const frame = dialog.querySelector('iframe')
let opener
let scrollY = 0
if (typeof dialog.showModal === 'function') {
  library.addEventListener('click', event => {
    const link = event.target.closest('.sandbox-link')
    if (
      !link ||
      event.ctrlKey ||
      event.metaKey ||
      event.shiftKey ||
      event.altKey
    )
      return
    event.preventDefault()
    opener = link
    frame.src =
      link.href.replace('/s/', '/embed/').replace('&file=', '&module=') +
      '&autoresize=1'
    scrollY = window.scrollY
    document.body.style.top = `-${scrollY}px`
    document.body.classList.add('dialog-open')
    dialog.showModal()
  })
  dialog
    .querySelector('.close-dialog')
    .addEventListener('click', () => dialog.close())
  dialog.addEventListener('click', event => {
    if (event.target !== dialog) return
    const rect = dialog.getBoundingClientRect()
    if (
      event.clientX < rect.left ||
      event.clientX > rect.right ||
      event.clientY < rect.top ||
      event.clientY > rect.bottom
    )
      dialog.close()
  })
  dialog.addEventListener('close', () => {
    frame.removeAttribute('src')
    document.body.classList.remove('dialog-open')
    document.body.style.top = ''
    window.scrollTo(0, scrollY)
    opener?.focus({ preventScroll: true })
  })
}
const topLink = document.querySelector('.to-top')
const updateTop = () => {
  topLink.hidden = window.scrollY <= 160
}
window.addEventListener('scroll', updateTop, { passive: true })
updateTop()
