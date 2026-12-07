import { afterEach, describe, expect, it, vi } from 'vitest';
import { installPressFeedback } from './motion';

describe('installPressFeedback', () => {
  afterEach(() => {
    document.body.innerHTML = '';
  });

  function setup() {
    document.body.innerHTML = '<a href="#x" data-press="0.985"><b>inner</b></a><p>plain</p>';
    const link = document.querySelector('a')!;
    const animation = { cancel: vi.fn() };
    link.animate = vi.fn(() => animation) as unknown as typeof link.animate;
    return { link, animation, dispose: installPressFeedback() };
  }

  it('shrinks the pressed element to its own scale and springs back on release', () => {
    const { link, animation, dispose } = setup();

    link.querySelector('b')!.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(link.animate).toHaveBeenCalledTimes(1);
    expect(vi.mocked(link.animate).mock.calls[0][0]).toEqual([{ scale: '1' }, { scale: '0.985' }]);

    document.dispatchEvent(new Event('pointerup'));
    expect(animation.cancel).toHaveBeenCalledTimes(1);
    expect(link.animate).toHaveBeenCalledTimes(2);
    dispose();
  });

  it('ignores elements without data-press and stops after cleanup', () => {
    const { link, dispose } = setup();

    document.querySelector('p')!.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(link.animate).not.toHaveBeenCalled();

    dispose();
    link.dispatchEvent(new Event('pointerdown', { bubbles: true }));
    expect(link.animate).not.toHaveBeenCalled();
  });
});
