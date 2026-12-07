// Everything on the counter can be examined without losing the current shift.
function panelHeading(kicker, title) {
  return '<div class="panel-heading"><div class="kicker">' + kicker + '</div><h2 id="closeup-title">' + title +
    '</h2></div><button class="close-panel" data-do="close" aria-label="Close">' + Ink.icon('close') + '</button>';
}

function panelButton(action, label, glyph = 'arrow', disabled = false) {
  return '<button class="paper-button" data-do="' + action + '"' + (disabled ? ' disabled' : '') + '>' +
    label + Ink.icon(glyph) + '</button>';
}

function letterCloseup(revealed) {
  const clue = revealed ?
    '<div class="letter-verses"><p>Follow the <em>sun</em> as it sets.</p><p>Cross on the turning <em>tide</em>.</p><p>Wait for the old <em>bell</em> to ring.</p></div><span class="signature">Always, Ma</span>' :
    '<div class="letter-verses"><p>The ink is gone. A street name glimmers in the grain when I tilt the page.</p></div>';
  return '<div class="letter-sheet"><div class="letter-copy">' +
    panelHeading(revealed ? 'Correspondence · Watermark revealed' : 'Correspondence · Unread', 'Rue’s letter') +
    '<div class="letter-rule"></div><span class="salutation">My little Rue,</span>' + clue +
    '<div class="panel-actions">' + (revealed ? panelButton('close', 'Fold letter') : panelButton('reveal', 'Use moon lens', 'lens')) +
    '</div></div><div class="print-mount"><figure class="stamp-print"><img src="art/bellwether-print.webp" alt="A postage engraving of the sun, tide, and a bell tower"><figcaption>Bellwether Post</figcaption></figure><div class="round-postmark" aria-hidden="true">LANTERN OFFICE<span>✧</span>NIGHT MAIL</div></div></div>';
}

function routePressPanel() {
  const impressions = [0, 1, 2].map((i) => {
    const die = shift.impressions[i];
    return '<div class="impression' + (die ? ' inked' : '') + '">' + (die ? Ink.icon(die) : '<span>' + ['I','II','III'][i] + '</span>') + '</div>';
  }).join('<span class="ticket-dash"></span>');
  const dies = ['bell', 'leaf', 'tide', 'sun'].map((die) =>
    '<button class="die-key" data-die="' + die + '"' + (!shift.loaded || shift.impressions.length === 3 ? ' disabled' : '') + '>' +
    '<span class="die-face">' + Ink.icon(die) + '</span><span>' + dieNames[die] + '</span></button>').join('');
  let message = 'Slide a blank waybill beneath the brass foot.';
  if (shift.loaded) message = shift.impressions.length < 3 ? 'Choose three dies in the order of the route.' : 'The dies are set. Pull the handle to seal the waybill.';
  return '<div class="press-panel">' + panelHeading('Counter instrument · No. 3', 'The sorting press') +
    '<div class="iron-plate"><i class="rivet"></i><i class="rivet"></i><i class="rivet"></i><i class="rivet"></i>' +
    '<div class="press-ticket' + (shift.loaded ? ' loaded' : '') + '"><div class="ticket-title">' + Ink.icon('moth') + '<span>Night route waybill</span></div>' +
    '<div class="impressions">' + impressions + '</div><div class="ticket-bottom">Bellwether Harbor Postal Service</div></div>' +
    '<div class="die-row">' + dies + '</div></div>' +
    '<p class="press-message" role="status">' + (shift.pressMessage || message) + '</p>' +
    '<div class="panel-actions"><button class="plain-button" data-do="clear"' + (!shift.impressions.length ? ' disabled' : '') + '>' + Ink.icon('reset') + 'Reset dies</button>' +
    (shift.loaded ? panelButton('pull','Pull handle','arrow',shift.impressions.length !== 3) : panelButton('load','Load blank waybill')) + '</div></div>';
}

function fieldNotesPanel() {
  const entries = [
    ['Last delivery', 'Rue has a letter for Bellwether Street. That street went under when the harbor flooded.'],
    ['A letter in hand', 'Ma drew the way in the grain of the paper. Hold the moon lens over the letter.'],
    ['The watermark', 'Follow the setting sun. Cross the turning tide. Wait for the bell. Stamp the waybill in that order.'],
    ['A route to carry', 'Purl can read the raised seal with her feet. Bring her the waybill and the letter.'],
    ['Delivered', 'Across the tide, one little light has come on again.'],
  ];
  const notes = entries.slice(0, deliveryStage() + 1).map(([label, copy]) =>
    '<li><strong>' + label + '</strong><p>' + copy + '</p></li>').join('');
  return '<div class="notebook">' + panelHeading('Carrier’s notebook', 'Field notes') +
    '<ol class="note-list">' + notes + '</ol>' + panelButton('close','Back to shift') + '</div>';
}

function controlsPanel() {
  return '<div class="notebook">' + panelHeading('At the counter', 'How to play') +
    '<p class="help-intro">Get Rue’s last letter safely across the harbor.</p><dl class="help-list">' +
    '<dt>Click a label</dt><dd>Talk to Rue, examine the press, or visit Purl.</dd>' +
    '<dt>Use the mailbag</dt><dd>Select an item, then click what you want to use it with. Select it again to put it down.</dd>' +
    '<dt>Tab · Enter</dt><dd>Move between controls and activate them. Space works too.</dd>' +
    '<dt>1 · 2 · 3</dt><dd>Use the sorting press, talk to Rue, or visit Purl.</dd>' +
    '<dt>I · Escape</dt><dd>Focus your mailbag, or close a view and put a held item away.</dd></dl>' +
    panelButton('close','Back to shift') + '</div>';
}

function renderCloseup() {
  const modal = document.getElementById('closeup');
  if (!shift.panel) {
    if (modal.open) modal.close();
    return;
  }
  const previous = document.activeElement;
  const key = previous?.dataset.do || previous?.dataset.die;
  let contents;
  switch (shift.panel) {
    case 'clue': contents = letterCloseup(true); break;
    case 'letter': contents = letterCloseup(false); break;
    case 'press': contents = routePressPanel(); break;
    case 'notes': contents = fieldNotesPanel(); break;
    case 'help': contents = controlsPanel(); break;
    case 'replay':
      contents = '<div class="notebook">' + panelHeading('Shift complete', 'Open the office again?') +
        '<p class="help-intro">Rue and Purl will be waiting at the counter with a fresh letter.</p><div class="panel-actions">' +
        panelButton('close','Stay here') + panelButton('restart','Start new shift','reset') + '</div></div>';
      break;
  }
  const inner = document.getElementById('closeup-inner');
  const wasOpen = modal.open;
  modal.dataset.panel = shift.panel;
  inner.innerHTML = contents;
  if (!wasOpen) modal.showModal();
  if (wasOpen && key) {
    const equivalent = Array.from(inner.querySelectorAll('button:not(:disabled)')).find((button) => button.dataset.do === key || button.dataset.die === key);
    if (equivalent) equivalent.focus({ preventScroll: true });
    else (inner.querySelector('[data-do=pull]:not(:disabled),[data-die]:not(:disabled)') || inner.querySelector('button')).focus({ preventScroll: true });
  }
}
