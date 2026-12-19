// @vitest-environment jsdom
import { beforeEach, describe, expect, it, vi } from 'vitest'

describe('FitZone public homepage', () => {
  beforeEach(() => {
    vi.resetModules()
    document.body.innerHTML = '<div id="app"></div>'
  })

  it('renders the primary hero and member conversion links', async () => {
    await import('./main')

    expect(document.querySelector('h1')?.textContent).toContain('BUILD YOUR')
    expect(document.body.textContent).toContain('Start free trial')
    expect(document.body.textContent).toContain('Choose performance')
  })
})
