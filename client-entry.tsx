import React from 'react'
import { createRoot } from 'react-dom/client'
import { WikiInput } from './src/components/WikiInput'
import { WikiTextarea } from './src/components/WikiTextarea'
import { wikiFormRemarkPlugin } from './src/remark-plugin'
import { initOutputBridge } from './src/output-bridge'
import './src/styles.css'

const packageName = 'growi-plugin-wiki-input'

function mountForms(): void {
  document.querySelectorAll<HTMLElement>('[data-wiki-form="mount"]:not([data-mounted])').forEach(el => {
    el.dataset.mounted = '1'
    const { type, id, label, default: def } = el.dataset
    if (!id) return
    const root = createRoot(el)
    if (type === 'input') {
      root.render(<WikiInput id={id} label={label ?? ''} defaultValue={def ?? ''} />)
    } else if (type === 'textarea') {
      root.render(<WikiTextarea id={id} label={label ?? ''} defaultValue={def ?? ''} />)
    }
  })
}

function activate(): void {
  const facade = window.growiFacade
  if (!facade?.markdownRenderer?.optionsGenerators) return

  const gen = facade.markdownRenderer.optionsGenerators
  const wrapOptions = (options: { remarkPlugins: unknown[]; [k: string]: unknown }) => {
    options.remarkPlugins = [...(options.remarkPlugins ?? []), wikiFormRemarkPlugin]
    return options
  }

  const origView = gen.customGenerateViewOptions
  gen.customGenerateViewOptions = (opts) => wrapOptions(origView ? origView(opts) : opts)

  const origPreview = gen.customGeneratePreviewOptions
  gen.customGeneratePreviewOptions = (opts) => wrapOptions(origPreview ? origPreview(opts) : opts)

  // MutationObserver for React mount
  const mountObserver = new MutationObserver(() => mountForms())
  mountObserver.observe(document.body, { childList: true, subtree: true })

  initOutputBridge()
}

function deactivate(): void {}

window.pluginActivators = window.pluginActivators ?? {}
window.pluginActivators[packageName] = { activate, deactivate }
