/**
 * The test double enforces this repository's own rule for the one prop a card
 * can trip over without any DOM: the credential reference is never handed to
 * React as a `ref`.
 *
 * This is a regression gate, not a curiosity. A prop named `ref` on a function
 * component typechecks (the props interface can declare it) and records
 * perfectly in a naive stub. Under React 18 the string reached no component and
 * threw error #290, "Element ref was specified as a string (%s) but no owner was
 * set", which the shell reported as `slot entry crashed` for every slot the card
 * registered, so the settings surface disappeared instead of rendering. React 19
 * makes `ref` an ordinary prop and removed that error, so the runtime no longer
 * catches the mistake; the stub keeps the check on the repository's own terms.
 */

import { describe, expect, it } from 'vitest'
import { jsx, jsxDEV, jsxs } from './stubs/jsx-runtime.ts'

function Probe(props: { readonly label: string }) {
  return props.label
}

describe('jsx-runtime stub', () => {
  it('records an element as a descriptor', () => {
    const element = jsx('code', { className: 'x' }) as { type: unknown; props: unknown }
    expect(element.type).toBe('code')
    expect(element.props).toEqual({ className: 'x' })
  })

  it('rejects a credential reference staged as a ref, whichever runtime entry is used', () => {
    const expected = /Element ref was specified as a string \(TAVILY_API_KEY\)/
    expect(() => jsx(Probe, { label: 'a', ref: 'TAVILY_API_KEY' })).toThrow(expected)
    expect(() => jsxs(Probe, { label: 'a', ref: 'TAVILY_API_KEY' })).toThrow(expected)
    expect(() => jsxDEV(Probe, { label: 'a', ref: 'TAVILY_API_KEY' })).toThrow(expected)
  })

  it('passes a real ref through as an ordinary prop', () => {
    const ref = { current: null }
    const element = jsx(Probe, { label: 'a', ref }) as { props: Record<string, unknown> }
    expect(element.props['ref']).toBe(ref)
  })
})
