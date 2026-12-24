import { describe, it, expect } from 'vitest'
import { renderToString } from 'react-dom/server'
import App from './App.jsx'

describe('App', () => {
  it('shows the text "Chess clock"', () => {
    expect(renderToString(<App />)).toContain('Chess clock')
  })
})
