export function bounceItem(item: HTMLElement): void {
  item.classList.remove('nav-bar__item--bounce');
  requestAnimationFrame(() => {
    item.classList.add('nav-bar__item--bounce');
  });
}
