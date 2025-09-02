/**
 * Zone JS é necessário para o Angular.
 */
import 'zone.js';

/**
 * Polyfills para compatibilidade com navegadores antigos
 */
import 'zone.js/plugins/zone-error'; // Incluído apenas em desenvolvimento

// Polyfill para ResizeObserver (necessário para alguns componentes PrimeNG)
if (typeof window !== 'undefined' && !window.ResizeObserver) {
  window.ResizeObserver = class ResizeObserver {
    observe() {}
    unobserve() {}
    disconnect() {}
  } as any;
}

// Polyfill para IntersectionObserver
if (typeof window !== 'undefined' && !window.IntersectionObserver) {
  window.IntersectionObserver = class IntersectionObserver {
    constructor() {}
    observe() {}
    unobserve() {}
    disconnect() {}
  } as any;
}

// Polyfill para requestAnimationFrame
if (typeof window !== 'undefined' && !window.requestAnimationFrame) {
  window.requestAnimationFrame = (callback) => setTimeout(callback, 16);
  window.cancelAnimationFrame = (id) => clearTimeout(id);
}

