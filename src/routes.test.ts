import { describe, expect, it } from 'vitest'
import { pageForPath } from './routes'

describe('pageForPath', () => {
  it('maps the legal paths, with or without a trailing slash', () => {
    expect(pageForPath('/impressum')).toEqual({ kind: 'legal', doc: 'impressum' })
    expect(pageForPath('/impressum/')).toEqual({ kind: 'legal', doc: 'impressum' })
    expect(pageForPath('/datenschutz')).toEqual({ kind: 'legal', doc: 'privacy' })
  })

  it('falls back to the home page', () => {
    expect(pageForPath('/')).toEqual({ kind: 'home' })
    expect(pageForPath('/unknown')).toEqual({ kind: 'home' })
  })
})
