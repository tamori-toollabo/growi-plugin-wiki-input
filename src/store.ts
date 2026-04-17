const store = new Map<string, string>()

export function setValue(id: string, value: string): void {
  store.set(id, value)
  window.dispatchEvent(new CustomEvent('wiki_free_update', { detail: { id, value } }))
}

export function getValue(id: string): string {
  return store.get(id) ?? ''
}
