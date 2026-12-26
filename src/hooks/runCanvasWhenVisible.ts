/** Run a canvas draw loop only while its canvas is on screen and its tab is active. */
export function runCanvasWhenVisible(canvas: HTMLCanvasElement, render: () => void): () => void {
  let animationFrameId: number | null = null;
  let isIntersecting = false;
  let isPageVisible = !document.hidden;

  const stop = () => {
    if (animationFrameId !== null) {
      cancelAnimationFrame(animationFrameId);
      animationFrameId = null;
    }
  };

  const frame = () => {
    animationFrameId = null;
    if (!isIntersecting || !isPageVisible) return;
    render();
    animationFrameId = requestAnimationFrame(frame);
  };

  const start = () => {
    if (animationFrameId === null && isIntersecting && isPageVisible) {
      frame();
    }
  };

  const observer = typeof IntersectionObserver === 'undefined'
    ? null
    : new IntersectionObserver(([entry]) => {
      isIntersecting = entry.isIntersecting;
      if (isIntersecting) start();
      else stop();
    });

  if (observer) {
    observer.observe(canvas);
  } else {
    isIntersecting = true;
    start();
  }

  const handleVisibilityChange = () => {
    isPageVisible = !document.hidden;
    if (isPageVisible) start();
    else stop();
  };

  document.addEventListener('visibilitychange', handleVisibilityChange);

  return () => {
    stop();
    observer?.disconnect();
    document.removeEventListener('visibilitychange', handleVisibilityChange);
  };
}
