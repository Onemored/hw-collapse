import './css/style.css';
import Collapse from './js/Collapse';

document.addEventListener('DOMContentLoaded', () => {
  const toggle = document.querySelector('.collapse-toggle');
  const collapse = document.querySelector('.collapse');

  const widget = new Collapse(toggle, collapse);
  widget.init();
});
