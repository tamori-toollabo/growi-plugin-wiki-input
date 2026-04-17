import { getValue } from './store'

const OUT_RE = /\[wiki_out:(\w+)\]/g

function replacePlaceholders(text: string): string {
  return text.replace(OUT_RE, (_, id) => getValue(id))
}

function replaceTextNodes(root: Node = document.body): void {
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT)
  const nodes: Text[] = []
  let n: Node | null
  while ((n = walker.nextNode())) nodes.push(n as Text)
  for (const textNode of nodes) {
    if (!OUT_RE.test(textNode.nodeValue ?? '')) continue
    OUT_RE.lastIndex = 0
    const parent = textNode.parentElement
    if (!parent || parent.dataset.wikiOut != null) continue
    const span = document.createElement('span')
    span.dataset.wikiOutWrapper = '1'
    span.innerHTML = (textNode.nodeValue ?? '').replace(OUT_RE, (_, id) => {
      const s = document.createElement('span')
      s.dataset.wikiOut = id
      s.textContent = getValue(id)
      return s.outerHTML
    })
    parent.replaceChild(span, textNode)
  }
}

function updateOutputSpans(): void {
  document.querySelectorAll<HTMLElement>('[data-wiki-out]').forEach(el => {
    el.textContent = getValue(el.dataset.wikiOut ?? '')
  })
}

export function initOutputBridge(): void {
  // wiki_free_update → span更新
  window.addEventListener('wiki_free_update', () => updateOutputSpans())

  // MutationObserver → 再レンダリング対応
  const observer = new MutationObserver(() => replaceTextNodes())
  observer.observe(document.body, { childList: true, subtree: true })
  replaceTextNodes()

  // clipboard monkey-patch (Growiコピーボタン対応)
  const originalWriteText = navigator.clipboard.writeText.bind(navigator.clipboard)
  navigator.clipboard.writeText = (text: string) => originalWriteText(replacePlaceholders(text))

  // Ctrl+C 安全網
  document.addEventListener('copy', (e) => {
    const sel = window.getSelection()?.toString() ?? ''
    if (!OUT_RE.test(sel)) return
    OUT_RE.lastIndex = 0
    e.clipboardData?.setData('text/plain', replacePlaceholders(sel))
    e.preventDefault()
  })
}
