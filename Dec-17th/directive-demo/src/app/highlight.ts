import { Directive, signal, input } from '@angular/core';

@Directive({
  selector: '[appHighlight]',
  host: {
    '(mouseenter)':'isHovered.set(true)',
    '(mouseleave)':'isHovered.set(false)',
    '[style.fontSize]': 'isHovered() ? (appHighlight() || "40px") : null'
  }
})
export class Highlight {

  appHighlight = input('40px');

  isHovered = signal(false);

}
