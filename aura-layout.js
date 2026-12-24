(() => {
  const bar = document.querySelector("nav.glass-panel>div:first-child");
  if (!bar) return;
  const links = bar.children[1];
  const fit = () => {
    bar.classList.toggle("hz-wide", innerWidth >= 1200);
    if (
      bar.scrollWidth > bar.clientWidth ||
      bar.getBoundingClientRect().width <
        bar.children[0].offsetWidth +
          links.offsetWidth +
          bar.children[2].offsetWidth +
          80
    )
      bar.classList.remove("hz-wide");
  };
  new ResizeObserver(fit).observe(bar);
  new MutationObserver(fit).observe(bar, {
    childList: true,
    subtree: true,
    characterData: true,
  });
  document.fonts.ready.then(fit);
  fit();
})();
