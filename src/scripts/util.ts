export const $ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => r.querySelector<T>(s);
export const $$ = <T extends Element = HTMLElement>(s: string, r: ParentNode = document) => [
  ...r.querySelectorAll<T>(s),
];
export const quieto = matchMedia("(prefers-reduced-motion: reduce)");
export const limitar = (v: number, min: number, max: number) => Math.min(max, Math.max(min, v));
