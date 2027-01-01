/**
 * <xii-dropdown> and <xii-megamenu> show and hide a panel with a button. The
 * content stays normal HTML (links in a list), and there is no shadow DOM.
 *
 * Classes
 *   on-hover, mega-link        also open with the mouse. They work with CSS alone
 *                              until this script takes over.
 *
 * Methods
 *   open()  close()  toggle()  isOpen()
 *
 * Events (they bubble; the prefix is "dropdown" or "megamenu")
 *   dropdown:before-open       cancel with event.preventDefault()
 *   dropdown:open
 *   dropdown:before-close      cancel with event.preventDefault()
 *   dropdown:close
 */
(() => {
  const HOVER_CLASSES = ['on-hover', 'mega-link'];
  const HOVER_CLOSE_DELAY = 150; // ms, time to cross the gap to the panel
  const OPEN = 'xii-dropdown.open, xii-megamenu.open';

  let last_id = 0;

  class XiiDropdown extends HTMLElement {
    #hover = false;
    #opened_by_hover = false;
    #timer = null;
    #observer = new MutationObserver(() => this.#sync());

    #on_outside_press = (event) => {
      if (!this.contains(event.target)) this.close();
    };

    // On the document, because a hovered dropdown doesn't have focus
    #on_keydown = (event) => {
      if (event.key !== 'Escape' || event.defaultPrevented) return;
      if (this.querySelector(OPEN)) return; // the inner one goes first
      event.preventDefault();
      this.close();
    };

    constructor () {
      super();
      this.addEventListener('click', (event) => this.#on_click(event));
      this.addEventListener('focusout', ({ relatedTarget }) => {
        if (relatedTarget && !this.contains(relatedTarget)) this.close();
      });
      this.addEventListener('pointerenter', (event) => this.#on_enter(event));
      this.addEventListener('pointerleave', (event) => this.#on_leave(event));
    }

    connectedCallback () {
      HOVER_CLASSES.forEach((name) => {
        if (!this.classList.contains(name)) return;
        this.#hover = true;
        this.classList.remove(name);
      });
      this.#sync();
      this.#observer.observe(this, { childList: true });
    }

    disconnectedCallback () {
      this.#observer.disconnect();
      this.#render(false);
    }

    get button () {
      return this.querySelector(':scope > button');
    }

    get panel () {
      return this.querySelector(':scope > .dropdown, :scope > .megamenu');
    }

    isOpen () {
      return this.classList.contains('open');
    }

    // open() and close() return true when the state changed

    open () {
      if (this.isOpen() || !this.button || !this.panel) return false;
      if (!this.#emit('before-open', true)) return false;

      // Only one branch stays open
      document.querySelectorAll(OPEN).forEach((other) => {
        if (!other.contains(this)) other.close();
      });

      this.#opened_by_hover = false;
      this.#render(true);
      this.#emit('open');
      return true;
    }

    close () {
      if (!this.isOpen() || !this.#emit('before-close', true)) return false;

      this.querySelectorAll(OPEN).forEach((inner) => inner.close());

      // Keyboard focus must not disappear together with the panel
      if (this.panel?.contains(document.activeElement)) {
        this.button?.focus({ preventScroll: true });
      }

      this.#render(false);
      this.#emit('close');
      return true;
    }

    toggle () {
      return this.isOpen() ? this.close() : this.open();
    }

    #on_click (event) {
      const button = event.target.closest('button');
      if (!button || button !== this.button) return;

      // The mouse already opened it: the click keeps it open
      if (this.isOpen() && this.#opened_by_hover) {
        this.#opened_by_hover = false;
        return;
      }
      this.toggle();
    }

    #on_enter ({ pointerType }) {
      if (!this.#hover || pointerType !== 'mouse') return;
      clearTimeout(this.#timer);
      if (this.open()) this.#opened_by_hover = true;
    }

    #on_leave ({ pointerType }) {
      if (!this.#hover || pointerType !== 'mouse') return;
      clearTimeout(this.#timer);
      this.#timer = setTimeout(() => {
        if (this.#opened_by_hover) this.close();
      }, HOVER_CLOSE_DELAY);
    }

    #sync () {
      const { button, panel } = this;
      if (!button || !panel) return;

      while (!panel.id) {
        const id = `${this.localName}-${++last_id}`;
        if (!document.getElementById(id)) panel.id = id;
      }
      button.setAttribute('aria-controls', panel.id);
      button.setAttribute('aria-expanded', String(this.isOpen()));
    }

    #render (is_open) {
      clearTimeout(this.#timer);
      this.classList.toggle('open', is_open);
      this.button?.setAttribute('aria-expanded', String(is_open));

      const method = is_open ? 'addEventListener' : 'removeEventListener';
      document[method]('pointerdown', this.#on_outside_press);
      document[method]('keydown', this.#on_keydown);
    }

    #emit (name, cancelable = false) {
      const prefix = this.localName.replace('xii-', '');
      return this.dispatchEvent(new CustomEvent(`${prefix}:${name}`, {
        bubbles: true,
        cancelable,
      }));
    }
  }

  ['xii-dropdown', 'xii-megamenu'].forEach((tag) => {
    if (!customElements.get(tag)) {
      customElements.define(tag, class extends XiiDropdown {});
    }
  });
})();
