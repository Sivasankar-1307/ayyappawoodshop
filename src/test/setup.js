import '@testing-library/jest-dom/vitest';
import { vi } from 'vitest';

// Polyfill IntersectionObserver for Framer Motion whileInView animations in jsdom
class MockIntersectionObserver {
  constructor() {}
  observe() {}
  unobserve() {}
  disconnect() {}
}

if (typeof window !== 'undefined') {
  window.IntersectionObserver = MockIntersectionObserver;

  window.scrollTo = vi.fn();

  if (!window.matchMedia) {
    window.matchMedia = (query) => ({
      matches: false,
      media: query,
      onchange: null,
      addListener: vi.fn(),
      removeListener: vi.fn(),
      addEventListener: vi.fn(),
      removeEventListener: vi.fn(),
      dispatchEvent: vi.fn()
    });
  }
}
