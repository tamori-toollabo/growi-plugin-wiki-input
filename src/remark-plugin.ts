import type { Plugin } from 'unified'
import type { Root, Text, Parent } from 'mdast'
import { visit } from 'unist-util-visit'

const INPUT_RE = /\[wiki_input:(\w+)(?:\s+label="([^"]*)")?(?:\s+default="([^"]*)")?\]/g
const TEXTAREA_RE = /\[wiki_textarea:(\w+)(?:\s+label="([^"]*)")?\]/g

function escapeHtml(s: string): string {
  return s.replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;')
}

export const wikiFormRemarkPlugin: Plugin<[], Root> = () => (tree) => {
  visit(tree, 'text', (node: Text, index: number | undefined, parent: Parent | undefined) => {
    if (!parent || index == null) return
    const text = node.value
    const combined = new RegExp(`(${INPUT_RE.source}|${TEXTAREA_RE.source})`, 'g')
    const parts: Array<{ type: string; value: string }> = []
    let last = 0
    let match: RegExpExecArray | null

    while ((match = combined.exec(text)) !== null) {
      if (match.index > last) {
        parts.push({ type: 'text', value: text.slice(last, match.index) })
      }
      const full = match[0]
      const inputMatch = /^\[wiki_input:(\w+)(?:\s+label="([^"]*)")?(?:\s+default="([^"]*)")?\]$/.exec(full)
      const textareaMatch = /^\[wiki_textarea:(\w+)(?:\s+label="([^"]*)")?\]$/.exec(full)
      if (inputMatch) {
        const [, id, label = '', def = ''] = inputMatch
        parts.push({
          type: 'html',
          value: `<div data-wiki-form="mount" data-type="input" data-id="${escapeHtml(id)}" data-label="${escapeHtml(label)}" data-default="${escapeHtml(def)}"></div>`
        })
      } else if (textareaMatch) {
        const [, id, label = ''] = textareaMatch
        parts.push({
          type: 'html',
          value: `<div data-wiki-form="mount" data-type="textarea" data-id="${escapeHtml(id)}" data-label="${escapeHtml(label)}" data-default=""></div>`
        })
      }
      last = match.index + full.length
    }
    if (last < text.length) {
      parts.push({ type: 'text', value: text.slice(last) })
    }
    if (parts.length > 1 || (parts.length === 1 && parts[0].type === 'html')) {
      parent.children.splice(index, 1, ...parts.map(p =>
        p.type === 'text' ? { type: 'text' as const, value: p.value } : { type: 'html' as const, value: p.value }
      ))
      return index
    }
  })
}
