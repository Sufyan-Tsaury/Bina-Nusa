let externalTargetCallback: ((targetY: number) => void) | null = null;

export function registerSmoothScrollTarget(cb: ((targetY: number) => void) | null) {
  externalTargetCallback = cb;
}

export function smoothScrollToId(targetId: string, duration = 900, offset = 68) {
  const element = document.getElementById(targetId);
  if (!element) return;

  const targetY = Math.max(0, element.getBoundingClientRect().top + window.scrollY - offset);

  if (externalTargetCallback) {
    externalTargetCallback(targetY);
    return;
  }

  const startY = window.scrollY;
  const distance = targetY - startY;
  let startTime: number | null = null;

  const easeInOutQuart = (t: number): number => {
    return t < 0.5 ? 8 * t * t * t * t : 1 - Math.pow(-2 * t + 2, 4) / 2;
  };

  function step(currentTime: number) {
    if (startTime === null) startTime = currentTime;
    const elapsed = currentTime - startTime;
    const progress = Math.min(elapsed / duration, 1);
    window.scrollTo(0, startY + distance * easeInOutQuart(progress));

    if (elapsed < duration) {
      window.requestAnimationFrame(step);
    }
  }

  window.requestAnimationFrame(step);
}