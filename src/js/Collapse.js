export default class Collapse {
  constructor(toggleEl, collapseEl) {
    if (!toggleEl || !collapseEl) {
      throw new Error('Collapse: toggle element and collapse element are required');
    }

    this.toggleEl = toggleEl;
    this.collapseEl = collapseEl;

    this.onToggleClick = this.onToggleClick.bind(this);
    this.onTransitionEnd = this.onTransitionEnd.bind(this);
  }

  init() {
    this.toggleEl.addEventListener('click', this.onToggleClick);
    this.collapseEl.addEventListener('transitionend', this.onTransitionEnd);

    if (this.isCollapsed()) {
      this.collapseEl.style.height = '0px';
      return;
    }

    this.collapseEl.style.height = 'auto';
  }

  isCollapsed() {
    return this.collapseEl.dataset.collapsed === 'true';
  }

  onToggleClick() {
    if (this.isCollapsed()) {
      this.expand();
      return;
    }

    this.collapse();
  }

  expand() {
    this.collapseEl.dataset.collapsed = 'false';
    this.collapseEl.style.height = '0px';

    void this.collapseEl.offsetHeight;

    this.collapseEl.style.height = `${this.collapseEl.scrollHeight}px`;
  }

  collapse() {
    this.collapseEl.dataset.collapsed = 'true';
    this.collapseEl.style.height = `${this.collapseEl.scrollHeight}px`;

    void this.collapseEl.offsetHeight;

    this.collapseEl.style.height = '0px';
  }

  onTransitionEnd(event) {
    if (event.propertyName !== 'height') {
      return;
    }

    if (!this.isCollapsed()) {
      this.collapseEl.style.height = 'auto';
    }
  }

  destroy() {
    this.toggleEl.removeEventListener('click', this.onToggleClick);
    this.collapseEl.removeEventListener('transitionend', this.onTransitionEnd);
  }
}
