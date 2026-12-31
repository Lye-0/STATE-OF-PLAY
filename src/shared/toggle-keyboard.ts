/** Chromium can drop Space's native click while clearing a recent touch's active state.
 * Keep release-to-activate semantics and route through the ordinary click listener. */
export function bindSpace(button: HTMLButtonElement, signal: AbortSignal) {
  let armed = false;
  button.addEventListener('keydown', event => {
    if (event.key === 'Escape') armed = false;
    if (event.key !== ' ' || event.defaultPrevented || button.disabled) return;
    event.preventDefault();
    if (!event.repeat) armed = true;
  }, {signal});
  button.addEventListener('keyup', event => {
    if (event.key !== ' ' || !armed) return;
    armed = false;
    if (event.defaultPrevented || button.disabled) return;
    event.preventDefault();
    button.click();
  }, {signal});
  button.addEventListener('blur', () => { armed = false; }, {signal});
}
