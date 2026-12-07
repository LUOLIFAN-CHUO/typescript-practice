const SNAP_EASING =
  'linear(0, 0.0543, 0.1756, 0.3201, 0.4626, 0.59, 0.697, 0.7828, 0.8491, 0.8987, 0.9346, 0.9598, 0.977, 0.9883, 1)';
const SNAP_DURATION = 229;

export function prefersReducedMotion() {
  return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
}

/**
 * Press feedback for every element carrying `data-press`: it shrinks slightly
 * while a pointer (or Space / Enter) is held and springs back on release.
 * One delegated listener serves the whole page. Returns a cleanup function.
 */
export function installPressFeedback(root: Document = document) {
  const held = new Map<Element, Animation>();

  const target = (event: Event) =>
    event.target instanceof Element ? event.target.closest('[data-press]') : null;

  const down = (element: Element | null) => {
    if (!element || held.has(element) || prefersReducedMotion() || !element.animate) return;
    const scale = Number(element.getAttribute('data-press')) || 0.97;
    held.set(
      element,
      element.animate([{ scale: '1' }, { scale: String(scale) }], {
        duration: 90,
        easing: 'ease-out',
        fill: 'forwards',
      }),
    );
  };

  const up = (element: Element | null) => {
    const pressed = element && held.get(element);
    if (!element || !pressed) return;
    held.delete(element);
    const from = getComputedStyle(element).scale;
    pressed.cancel();
    element.animate([{ scale: from }, { scale: '1' }], {
      duration: SNAP_DURATION,
      easing: SNAP_EASING,
    });
  };

  const releaseAll = () => [...held.keys()].forEach(up);
  const onPointerDown = (event: Event) => down(target(event));
  const onKeyDown = (event: KeyboardEvent) => {
    if (!event.repeat && (event.key === ' ' || event.key === 'Enter')) down(target(event));
  };

  root.addEventListener('pointerdown', onPointerDown);
  root.addEventListener('pointerup', releaseAll);
  root.addEventListener('pointercancel', releaseAll);
  root.addEventListener('dragstart', releaseAll);
  root.addEventListener('keydown', onKeyDown);
  root.addEventListener('keyup', releaseAll);
  window.addEventListener('blur', releaseAll);

  return () => {
    root.removeEventListener('pointerdown', onPointerDown);
    root.removeEventListener('pointerup', releaseAll);
    root.removeEventListener('pointercancel', releaseAll);
    root.removeEventListener('dragstart', releaseAll);
    root.removeEventListener('keydown', onKeyDown);
    root.removeEventListener('keyup', releaseAll);
    window.removeEventListener('blur', releaseAll);
  };
}
