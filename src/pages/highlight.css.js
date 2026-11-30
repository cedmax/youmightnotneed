import { highlightStyles } from '../helpers/highlight.mjs'
export function GET() {
  return new Response(highlightStyles, {
    headers: { 'Content-Type': 'text/css' },
  })
}
