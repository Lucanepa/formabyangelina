import { describe, expect, it } from 'vitest'
import { PLAN_SLUGS, planRedirect } from './slugs'
import { gluteReconstruction } from './glute-reconstruction'

describe('planRedirect', () => {
  it('forwards a plan slug without a trailing slash', () => {
    expect(planRedirect('/glute_reconstruction')).toBe('/glute_reconstruction/')
  })

  it('leaves the plan URL itself and other paths alone', () => {
    expect(planRedirect('/glute_reconstruction/')).toBeNull()
    expect(planRedirect('/')).toBeNull()
    expect(planRedirect('/something-else')).toBeNull()
  })

  it('knows the slug of every plan', () => {
    expect(PLAN_SLUGS).toContain(gluteReconstruction.slug)
  })
})
