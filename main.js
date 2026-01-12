(() => {
  let raf = 0;

  const updatePosition = (btn, e) => {
    const { left, top, width, height } = btn.getBoundingClientRect();
    const x = ((e.clientX - left) / width) * 100;
    const y = ((e.clientY - top) / height) * 100;

    cancelAnimationFrame(raf);
    raf = requestAnimationFrame(() => {
      btn.style.setProperty("--x", `${x}%`);
      btn.style.setProperty("--y", `${y}%`);
    });
  };

  const handlePointer = (e) => {
    const btn = e.target.closest(".kl-btn");
    if (btn) updatePosition(btn, e);
  };

  document.addEventListener("pointerenter", handlePointer, true);
  document.addEventListener("pointermove", handlePointer, { passive: true });
  document.addEventListener("pointerleave", handlePointer, true);
})();
