(() => {
  const frame = document.querySelector('.totz-home .hero-art');
  const art = frame?.querySelector('.hero-art-image');
  if (!frame || !art) return;

  const canTilt = window.matchMedia('(prefers-reduced-motion: no-preference) and (hover: hover) and (pointer: fine)');
  const resetTilt = () => {
    art.style.removeProperty('--art-tilt-x');
    art.style.removeProperty('--art-tilt-y');
  };

  frame.addEventListener('pointermove', (event) => {
    if (event.pointerType !== 'mouse' || !canTilt.matches) return;
    const bounds = frame.getBoundingClientRect();
    const horizontal = (event.clientX - bounds.left) / bounds.width - .5;
    const vertical = (event.clientY - bounds.top) / bounds.height - .5;
    art.style.setProperty('--art-tilt-x', `${-vertical * 6}deg`);
    art.style.setProperty('--art-tilt-y', `${horizontal * 6}deg`);
  });
  frame.addEventListener('pointerleave', resetTilt);
  canTilt.addEventListener('change', resetTilt);
})();
