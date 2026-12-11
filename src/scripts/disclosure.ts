/**
 * Accordion / disclosure behaviour shared by all pages.
 *
 * Markup:
 *   <button type="button" data-disclosure aria-expanded="true|false" aria-controls="panel-id">...</button>
 *   <div id="panel-id" hidden>...</div>
 *
 * The button toggles aria-expanded and the panel's hidden attribute.
 * Put class="disclosure-icon" on the plus icon: it turns 45deg when open (no transition).
 */
document.querySelectorAll<HTMLButtonElement>('button[data-disclosure]').forEach((button) => {
  const panelId = button.getAttribute('aria-controls');
  const panel = panelId ? document.getElementById(panelId) : null;
  if (!panel) return;
  button.addEventListener('click', () => {
    const open = button.getAttribute('aria-expanded') !== 'true';
    button.setAttribute('aria-expanded', String(open));
    panel.hidden = !open;
  });
});
