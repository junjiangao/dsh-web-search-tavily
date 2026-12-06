/**
 * Test stub for `react/jsx-runtime` — the shell's module table resolves the
 * real one. The automatic runtime's calls are recorded as plain descriptors so
 * a spec can assert what a card rendered without a DOM.
 *
 * One rule is enforced rather than recorded: this repository's card never hands
 * the credential reference to React as a `ref`. React 19 makes `ref` an ordinary
 * prop and removed string refs, so the runtime no longer rejects the value —
 * React 18's error #290 ("Element ref was specified as a string (%s) but no
 * owner was set") is gone with them. The stub keeps the failure loud on this
 * repository's own terms, because a card that handed the key reference to React
 * as a ref would still be wrong and nothing else would catch it.
 */

/** Fragment marker, standing in for the runtime's own. */
export const Fragment = Symbol('Fragment')

/**
 * Record one element, rejecting the credential reference a card must not stage
 * as a ref.
 * @param type - the element type.
 * @param props - the element props.
 * @param key - the element key.
 * @returns a descriptor a spec can inspect.
 */
export function jsx(type: unknown, props: unknown, key?: unknown): unknown {
  const ref = (props as { ref?: unknown } | null | undefined)?.ref
  if (typeof ref === 'string') {
    throw new Error(
      `Element ref was specified as a string (${ref}):`
      + ' the card must never pass a credential reference as a React ref.',
    )
  }
  return { type, props, key }
}

export const jsxs = jsx

/**
 * The development runtime's element recorder, carrying the same descriptor.
 * @param type - the element type.
 * @param props - the element props.
 * @param key - the element key.
 * @returns a descriptor a spec can inspect.
 */
export function jsxDEV(type: unknown, props: unknown, key?: unknown): unknown {
  return jsx(type, props, key)
}
