import type Lenis from 'lenis';

export function getLenis(): Lenis | undefined {
  return (window as unknown as { lenis?: Lenis }).lenis;
}

export function setLenis(instance: Lenis): void {
  (window as unknown as { lenis: Lenis }).lenis = instance;
}
