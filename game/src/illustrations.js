// Ink drawings shared by the sign, the brass dies, and the mailbag.
const Ink = (() => {
  const lines = {
    book: '<path d="M3 5q5-1 9 2 4-3 9-2v14q-5-1-9 2-4-3-9-2zM12 7v14"/>',
    moon: '<path d="M18 15a7.6 7.6 0 0 1-10-10 8 8 0 1 0 10 10Z"/><path d="m17 3 .6 2 2 .7-2 .6-.6 2-.7-2-2-.6 2-.7Z" fill="currentColor" stroke="none"/>',
    sound: '<path d="m3 9 4 0 5-4v14l-5-4H3zM15 8q4 4 0 8M18 5q7 7 0 14"/>',
    silent: '<path d="m3 9 4 0 5-4v14l-5-4H3zM16 9l5 6m0-6-5 6"/>',
    bag: '<path d="M4 8h16l1 12H3zM8 8V6a4 4 0 0 1 8 0v2M4 11q8 5 16 0"/><path d="M11 12h2v4h-2z"/>',
    quill: '<path d="M4 20 17 7M6 17C7 6 13 3 21 3c-.5 6-6 14-15 14ZM6 21h12"/>',
    pointer: '<path d="m5 3 14 9-7 1.5L9 20Z"/>',
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    sun: '<circle cx="12" cy="12" r="4"/><path d="M12 1v3m0 16v3M1 12h3m16 0h3M4 4l2 2m12 12 2 2M4 20l2-2M18 6l2-2"/>',
    tide: '<path d="M2 8q2-4 5-1t5 0 5 0 5-1M2 13q2-4 5-1t5 0 5 0 5-1M2 18q2-4 5-1t5 0 5 0 5-1"/>',
    bell: '<path d="M4 17c5-3 1-12 8-12s3 9 8 12v1H4zM10 21h4M12 3v2"/>',
    leaf: '<path d="M4 19C2 9 8 4 21 3c-1 12-7 17-17 16Zm-1 2L16 8m-5 5v-4m-4 8h4"/>',
    lens: '<circle cx="10" cy="10" r="6"/><path d="m15 15 6 6"/>',
    hand: '<path d="M7 12V6a1.4 1.4 0 0 1 3 0v5-7a1.4 1.4 0 0 1 3 0v7-6a1.4 1.4 0 0 1 3 0v6-4a1.4 1.4 0 0 1 3 0v7c0 5-2 8-6 8-3 0-5-2-7-5l-3-4q-1-3 2-2l3 3"/>',
    chat: '<path d="M3 4h18v12H9l-5 4v-4H3zM7 9h1m3 0h1m3 0h1"/>',
    reset: '<path d="M4 11a8 8 0 1 1 1 6M4 5v6h6"/>',
    letter: '<path d="M2 5h20v14H2zM2 5l10 8L22 5"/>',
    star: '<path d="m12 1 2.8 8.2L23 12l-8.2 2.8L12 23l-2.8-8.2L1 12l8.2-2.8Z" fill="currentColor" stroke="none"/>',
  };

  function moth() {
    return '<svg class="moth-mark" viewBox="0 0 64 47" fill="none" aria-hidden="true"><g fill="currentColor"><path d="M30 20C21 7 11 6 2 6c1 9 5 18 15 20-4 1-6 4-7 7 7 3 14 0 20-8-3 8-3 13-1 17l3-7 3 7c2-4 2-9-1-17 6 8 13 11 20 8-1-3-3-6-7-7 10-2 14-11 15-20-9 0-19 1-28 14l-2-6z"/></g><g stroke="var(--ink-cut,#222320)" stroke-width="1.3"><path d="M6 9q15 5 23 14Q17 15 9 15m50-6Q44 14 35 23q12-8 20-8M15 30l10-5m24 5-10-5"/><path d="M18 21q-4-8-8-10m36 10q4-8 8-10"/></g><g stroke="currentColor" stroke-width="1.5"><path d="M31 17Q29 8 23 4m10 13q2-9 8-13M29 10l-4-1m10 1 4-1"/></g></svg>';
  }

  function icon(name) {
    if (name === 'moth') return moth();
    return '<svg class="icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.65" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (lines[name] || '') + '</svg>';
  }

  function item(name) {
    const art = {
      lens: '<g transform="rotate(33 36 30)"><path fill="#9b6137" stroke="#332622" stroke-width="2" d="M32 35h7v24q-3 4-7 0z"/><path stroke="#e0b66e" stroke-width="2" d="M34 40v17m-3-15h9"/><circle cx="35" cy="23" r="18" fill="#d5a65b" stroke="#44352c" stroke-width="2"/><circle cx="35" cy="23" r="14.5" fill="#406969" stroke="#6e5135" stroke-width="2"/><circle cx="35" cy="23" r="11.8" fill="#698e86"/><path fill="#cfe6cd" d="M25 21q1-10 12-9-7 4-10 14z"/><path fill="#b5cfb2" d="m39 23 1-3 1 3 3 1-3 1-1 3-1-3-3-1z"/><path fill="none" stroke="#f6df9c" d="M20 25a15 15 0 0 1 18-17"/></g>',
      waybill: '<g transform="rotate(-13 37 33)" stroke-linejoin="round"><path fill="#947e5b" d="M4 17h61v38H4z"/><path d="M5 13h60v35H5v-6q6-3 0-7v-7q6-3 0-7z" fill="#e8c68b" stroke="#624a32" stroke-width="1.6"/><path d="M10 17h51v27H10z" fill="none" stroke="#9a6447"/><path d="M47 14v33" stroke="#9a6447" stroke-dasharray="2 2"/><path d="M13 23h28m-28 13h28m-23-3h18" stroke="#a77150"/><path d="m17 27 5 2 4-3-1 4 10-2-7 5-6-2z" fill="#985342"/><circle cx="54" cy="29" r="4.5" fill="none" stroke="#995139"/><path d="M51 38h7" stroke="#9a6447"/></g>',
      letter: '<g transform="rotate(-11 37 30)" stroke="#876343"><path fill="#b69a74" d="M6 16h58v36H6z"/><path fill="#e7d3a4" d="M5 12h59v36H5z"/><path fill="#c6b18a" d="m5 48 23-20 9 1 27 19z"/><path fill="#f3dfaf" d="m5 12 29 23 30-23z"/><circle cx="34" cy="33" r="6" fill="#a34d3b"/><path d="m31 33 3-2 3 2-3 2z" fill="#de9771"/></g>',
    };
    const drawing = name === 'marked' ? art.waybill + '<g transform="rotate(-13 35 29)"><circle cx="30" cy="30" r="11" fill="#ab563a" stroke="#f3daa5"/><path d="m24 30 4 4 8-9" stroke="#f9dead" stroke-width="2" fill="none"/></g>' : art[name];
    return '<svg class="item-art" viewBox="0 0 73 64" aria-hidden="true">' + drawing + '</svg>';
  }
  return { icon, item };
})();
