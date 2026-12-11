/**
 * Accordion / disclosure behaviour shared by all pages.
 *
 * Markup:
 *   <button type="button" data-disclosure aria-expanded="true|false" aria-controls="panel-id">...</button>
 *   <div id="panel-id" hidden>...</div>
 *
 * The button toggles aria-expanded and the panel's hidden attribute. The panel's height
 * animates open and closed (skipped when reduced motion is requested).
 * Put class="disclosure-icon" on the plus icon: it turns 45deg when open.
 */
import { EASE_OUT, reducedMotion } from './motion';

const running = new WeakMap<HTMLElement, Animation>();

const collapsed: Keyframe = {
  height: '0px',
  paddingTop: '0px',
  paddingBottom: '0px',
  marginTop: '0px',
  marginBottom: '0px',
  opacity: 0
};

function expandedFrame(panel: HTMLElement): Keyframe {
  const cs = getComputedStyle(panel);
  return {
    height: `${panel.getBoundingClientRect().height}px`,
    paddingTop: cs.paddingTop,
    paddingBottom: cs.paddingBottom,
    marginTop: cs.marginTop,
    marginBottom: cs.marginBottom,
    opacity: 1
  };
}

/** Open or close one disclosure. Exported so grouped accordions can close their siblings. */
export function setOpen(button: HTMLButtonElement, open: boolean) {
  const panelId = button.getAttribute('aria-controls');
  const panel = panelId ? document.getElementById(panelId) : null;
  if (!panel) return;
  if ((button.getAttribute('aria-expanded') === 'true') === open && panel.hidden === !open) return;

  button.setAttribute('aria-expanded', String(open));
  running.get(panel)?.cancel();

  if (reducedMotion()) {
    panel.hidden = !open;
    return;
  }

  panel.style.boxSizing = 'border-box';
  panel.style.overflow = 'hidden';
  const cleanUp = () => {
    panel.style.removeProperty('box-sizing');
    panel.style.removeProperty('overflow');
    running.delete(panel);
  };

  let animation: Animation;
  if (open) {
    panel.hidden = false;
    animation = panel.animate([collapsed, expandedFrame(panel)], { duration: 500, easing: EASE_OUT });
  } else {
    animation = panel.animate([expandedFrame(panel), collapsed], { duration: 400, easing: EASE_OUT });
    animation.onfinish = () => {
      panel.hidden = true;
      cleanUp();
    };
  }
  if (open) animation.onfinish = cleanUp;
  animation.oncancel = cleanUp;
  running.set(panel, animation);
}

document.querySelectorAll<HTMLButtonElement>('button[data-disclosure]').forEach((button) => {
  button.addEventListener('click', () => {
    setOpen(button, button.getAttribute('aria-expanded') !== 'true');
  });
});
