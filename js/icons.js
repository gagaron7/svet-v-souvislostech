/* Světelný atlas – knihovna vlastních SVG ikon (24×24, linka 1,6 px, kulaté konce).
   Podpis: každá ikona má jeden „uzel souvislosti“ – plný puntík v akcentní barvě (.n).
   Použití:  Icons.svg('globe', { size: 24 })   nebo   <i data-ic="globe"></i> + Icons.hydrate(root)
   Barvu linky určuje currentColor, barvu uzlu proměnná --ic-node (výchozí --sv-ember). */
window.Icons = (function () {
  const N = (x, y, r) => '<circle class="n" cx="' + x + '" cy="' + y + '" r="' + (r || 1.7) + '"/>';
  const D = {
    // navigace a svět
    globe: '<circle cx="12" cy="12" r="9"/><ellipse cx="12" cy="12" rx="4" ry="9"/><path d="M3.2 9.5h17.6M3.2 14.5h17.6"/>' + N(18.6, 6.4),
    compass: '<circle cx="12" cy="12" r="9"/><path d="M15.8 8.2l-2.2 5.4-5.4 2.2 2.2-5.4z"/>' + N(12, 12, 1.4),
    network: '<circle cx="6" cy="17.5" r="2.1"/><circle cx="18" cy="17.5" r="2.1"/><path d="M7.2 15.8l3.6-6.6M16.8 15.8l-3.6-6.6M8.3 17.5h7.4"/>' + N(12, 7, 2.2),
    thread: '<path d="M4.5 16.5C9.5 16.5 8 7.5 12 7.5s2.5 9 7.5 9"/><circle cx="4.5" cy="16.5" r="1.6"/>' + N(19.5, 16.5, 1.9),
    pin: '<path d="M12 21s-6.5-5.6-6.5-10.5a6.5 6.5 0 0 1 13 0C18.5 15.4 12 21 12 21z"/>' + N(12, 10.5, 2.2),
    journal: '<path d="M5.5 4.5h11a2 2 0 0 1 2 2v13a1.5 1.5 0 0 1-1.5 1.5h-11A1.5 1.5 0 0 1 4 19.5v-13a2 2 0 0 1 1.5-2z"/><path d="M8 4.5V21M11 9h4.5M11 13h3.2"/>' + N(16, 15.8, 1.5),
    atlas: '<path d="M5.5 4h10a2.5 2.5 0 0 1 2.5 2.5V20H8a2.5 2.5 0 0 1-2.5-2.5z"/><path d="M5.5 17.5A2.5 2.5 0 0 1 8 15h10"/>' + N(12, 8.8, 1.8),
    profile: '<circle cx="11.5" cy="8.5" r="3.4"/><path d="M4.8 20c.7-3.8 3.4-5.8 6.7-5.8s6 2 6.7 5.8"/>' + N(18.8, 5.2, 1.6),
    target: '<circle cx="12" cy="12" r="6.8"/><path d="M12 2.8v3.4M12 17.8v3.4M2.8 12h3.4M17.8 12h3.4"/>' + N(12, 12, 1.8),
    // ovládání
    plus: '<path d="M12 5.5v13M5.5 12h13"/>',
    minus: '<path d="M5.5 12h13"/>',
    close: '<path d="M6.2 6.2l11.6 11.6M17.8 6.2L6.2 17.8"/>',
    back: '<path d="M14.5 5.5L8 12l6.5 6.5"/>',
    next: '<path d="M5 12h13.5M13 6.2l5.8 5.8-5.8 5.8"/>',
    chevron: '<path d="M9.5 5.5L16 12l-6.5 6.5"/>',
    check: '<path d="M5 12.8l4.4 4.4L19 7.4"/>',
    lock: '<rect x="6" y="10.5" width="12" height="9.5" rx="2.5"/><path d="M8.7 10.5V8.2a3.3 3.3 0 0 1 6.6 0v2.3"/>' + N(12, 15.2, 1.5),
    play: '<path d="M8.5 5.5v13l10.5-6.5z"/>',
    sound: '<path d="M4.5 9.8h3L12 6.3v11.4l-4.5-3.5h-3z"/><path d="M15.6 9.2a4 4 0 0 1 0 5.6M18.3 6.6a7.6 7.6 0 0 1 0 10.8"/>',
    mute: '<path d="M4.5 9.8h3L12 6.3v11.4l-4.5-3.5h-3z"/><path d="M16 9.6l4.6 4.8M20.6 9.6L16 14.4"/>',
    fullscreen: '<path d="M4 9V4h5M20 9V4h-5M4 15v5h5M20 15v5h-5"/>',
    sliders: '<path d="M4 8h9M19 8h1M4 16h1M11 16h9"/><circle cx="16" cy="8" r="2.2"/>' + N(8, 16, 2.2),
    eye: '<path d="M2.5 12S6 5.8 12 5.8 21.5 12 21.5 12 18 18.2 12 18.2 2.5 12 2.5 12z"/>' + N(12, 12, 2.6),
    timer: '<circle cx="12" cy="13.4" r="7.4"/><path d="M9.5 3h5M12 9.4v4l2.6 1.6"/>' + N(18.6, 6.6, 1.5),
    search: '<circle cx="10.5" cy="10.5" r="6.2"/><path d="M15.2 15.2L20 20"/>' + N(10.5, 10.5, 1.4),
    // pomoc a výzva
    hint: '<path d="M12 3a6.2 6.2 0 0 0-3.6 11.2c.7.6 1.1 1.3 1.1 2.1v.4h5v-.4c0-.8.4-1.5 1.1-2.1A6.2 6.2 0 0 0 12 3z"/><path d="M9.6 20h4.8"/>' + N(12, 9.6, 1.7),
    peak: '<path d="M2.8 19.5L9.2 8l4 7 2.3-3.7 5.7 8.2z"/>' + N(17.6, 5.8, 1.9),
    bars: '<path d="M6 19v-4M12 19V10M18 19V5"/>',
    spark: '<path d="M11 3.5c.6 4.6 2.4 6.4 7 7-4.6.6-6.4 2.4-7 7-.6-4.6-2.4-6.4-7-7 4.6-.6 6.4-2.4 7-7z"/>' + N(18.6, 18.4, 1.8),
    shield: '<path d="M12 3l7.5 2.8v5.6c0 4.4-3.1 7.8-7.5 9.6-4.4-1.8-7.5-5.2-7.5-9.6V5.8z"/><path d="M8.8 12l2.4 2.4 4.1-4.6"/>',
    say: '<path d="M5.5 4.5h13a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H12l-4.5 3.5v-3.5H5.5a2 2 0 0 1-2-2v-8a2 2 0 0 1 2-2z"/>' + N(12, 10.5, 1.8),
    medal: '<circle cx="12" cy="9.5" r="5.6"/><path d="M8.6 14.2L7 21l5-2.4 5 2.4-1.6-6.8"/>' + N(12, 9.5, 1.8),
    teacher: '<path d="M3 5.5h18v11.5H3zM8.5 21l3.5-4 3.5 4"/>' + N(12, 11.2, 1.8),
    // čočky (témata)
    nature: '<path d="M12 21v-9.5M12 11.5c0-4 2.6-6.3 6.8-6.3 0 4.2-2.6 6.3-6.8 6.3zM12 15.5c0-3.1-2-4.7-5.6-4.7 0 3.1 2 4.7 5.6 4.7z"/>',
    history: '<path d="M7 3.5h10M7 20.5h10M8.2 3.5c0 4.2 3.8 5 3.8 8.5s-3.8 4.3-3.8 8.5M15.8 3.5c0 4.2-3.8 5-3.8 8.5s3.8 4.3 3.8 8.5"/>' + N(12, 12, 1.5),
    people: '<circle cx="9" cy="8.6" r="3"/><path d="M3.2 19.5c.5-3.4 2.7-5 5.8-5s5.3 1.6 5.8 5"/><circle cx="17" cy="9.8" r="2.3"/>' + N(19.2, 17.6, 1.4),
    economy: '<path d="M4.5 8.5h12.8l-3-3M19.5 15.5H6.7l3 3"/>' + N(12, 12, 1.6),
    culture: '<path d="M9 17.5V6.2l10-2v11.3"/><circle cx="6.8" cy="17.5" r="2.2"/>' + N(16.8, 15.5, 2.2),
    science: '<path d="M9.8 3.5h4.4M10.6 3.5v5.8L5.7 17.6A2 2 0 0 0 7.4 20.5h9.2a2 2 0 0 0 1.7-2.9l-4.9-8.3V3.5"/>' + N(13.4, 16, 1.6),
    water: '<path d="M12 3.2s6 6.1 6 10.4a6 6 0 0 1-12 0C6 9.300 12 3.200 12 3.200z"/>' + N(14.4, 14.6, 1.5),
    food: '<path d="M12 21V9.5M12 9.5c-2.600 0-3.800-1.900-3.800-4.200 2.300 0 3.800 1.600 3.800 4.200zM12 9.5c2.600 0 3.800-1.900 3.800-4.200-2.300 0-3.800 1.600-3.800 4.200zM12 15c-2.600 0-3.800-1.900-3.800-4.200M12 15c2.600 0 3.800-1.900 3.800-4.200M12 20.500c-2.600 0-3.800-1.900-3.800-4.200M12 20.500c2.600 0 3.800-1.900 3.800-4.200"/>',
    energy: '<path d="M13.2 3L5.600 13.400H11L10.400 21l7.600-10.500h-5.400z"/>',
    city: '<path d="M4 20.500V9.500h6v11M10 20.500V4.500h6.500v16M16.500 20.500v-8H20v8M3 20.500h18"/>' + N(13.200, 8.500, 1.300),
    climate: '<path d="M10 14.200V5.500a2 2 0 0 1 4 0v8.700a4 4 0 1 1-4 0z"/><path d="M17.500 6.500h3M17.500 10h2"/>' + N(12, 16.500, 1.700)
  };
  function svg(name, o) {
    o = o || {}; const s = o.size || 24, body = D[name];
    if (!body) return '';
    return '<svg class="sv-ic ' + (o.cls || '') + '" viewBox="0 0 24 24" width="' + s + '" height="' + s + '" fill="none" stroke="currentColor" stroke-width="' + (o.stroke || 1.6) + '" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">' + body + '</svg>';
  }
  function hydrate(root) {
    (root || document).querySelectorAll('[data-ic]').forEach((el) => {
      if (el.firstChild && el.firstChild.nodeType === 1) return;
      el.innerHTML = svg(el.dataset.ic, { size: +el.dataset.size || 24 });
    });
  }
  return { svg, hydrate, names: Object.keys(D), has: (n) => n in D };
})();
