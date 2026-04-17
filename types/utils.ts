export interface GrowiFacade {
  markdownRenderer: {
    optionsGenerators: {
      customGenerateViewOptions?: (options: RemarkOptions) => RemarkOptions
      customGeneratePreviewOptions?: (options: RemarkOptions) => RemarkOptions
    }
  }
}
export interface RemarkOptions {
  remarkPlugins: unknown[]
  [key: string]: unknown
}
declare global {
  interface Window {
    growiFacade: GrowiFacade
    pluginActivators: Record<string, { activate: () => void; deactivate: () => void }>
  }
}
