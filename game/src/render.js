const element = (id) => document.getElementById(id);
const stations = [
  { id: 'press', label: 'Sorting press', verb: 'Work the' },
  { id: 'rue', label: 'Rue', verb: 'Talk to' },
  { id: 'purl', label: 'Courier moth', verb: 'Visit' },
];
const objectives = ['Find the letter’s route.', 'Read the lost address.', 'Stamp the night route.', 'Give Purl the waybill.', 'Letter delivered.'];
let lastBag = '';

function setUpOffice() {
  document.querySelectorAll('[data-icon]').forEach((node) => { node.innerHTML = Ink.icon(node.dataset.icon); });
  element('hotspots').innerHTML = stations.map(({ id, label }, i) =>
    '<button class="hotspot" data-place="' + id + '" aria-label="' + label + '" aria-keyshortcuts="' + (i + 1) + '">' +
    '<span class="tag"><span class="pin" aria-hidden="true"></span><span><small class="verb"></small>' + label +
    '</span></span></button>').join('');
}

function renderRoom() {
  element('hotspots').hidden = shift.posted;
  document.querySelectorAll('.hotspot').forEach((button, i) => {
    const verb = shift.held ? 'Use ' + possessions[shift.held].toLowerCase() + ' on' : stations[i].verb;
    button.querySelector('.verb').textContent = verb + ' ';
  });
  const painting = element('painting');
  if (shift.posted !== element('scene').classList.contains('finished')) {
    element('scene').classList.toggle('finished', shift.posted);
    painting.src = shift.posted ? 'art/dawn-flight.webp' : 'art/lantern-office.webp';
    painting.alt = shift.posted ? 'Purl carries Rue’s letter over Bellwether Harbor at dawn, toward a light in the old tower.' :
      'Rue leans on the counter between the sorting press and Purl, a rose-winged courier moth.';
    element('location').textContent = shift.posted ? 'Bellwether Harbor' : 'The Lantern Office';
    element('chapter').textContent = shift.posted ? 'Epilogue' : 'Chapter I';
    element('shift-name').textContent = shift.posted ? 'First light' : 'Night shift';
    document.querySelector('.shift [data-icon]').innerHTML = Ink.icon(shift.posted ? 'sun' : 'moon');
    const message = element('flight-message');
    message.hidden = !shift.posted;
    message.innerHTML = '<div class="kicker">The last letter</div><h3>Delivered.</h3>';
  }
}

function renderDialogue() {
  const { speaker, text, action, actionLabel } = shift.speech;
  const [name, role] = Voices[speaker];
  element('speaker').textContent = name;
  element('role').textContent = role;
  element('line').textContent = text;
  element('speaker-stamp').dataset.speaker = speaker;
  document.querySelector('.portrait').innerHTML = speaker === 'you' ? Ink.icon('quill') : speaker === 'press' ? Ink.icon('letter') : '';
  const next = element('next');
  next.hidden = !action && !shift.posted;
  next.innerHTML = shift.posted ? 'New shift' + Ink.icon('reset') : actionLabel + Ink.icon('arrow');
}

function renderMailbag() {
  const items = inventoryItems();
  const key = items.join('|');
  if (key !== lastBag) {
    element('inventory').innerHTML = items.map((item) =>
      '<button class="slot" data-item="' + item + '">' + Ink.item(item) + '<span class="item-name">' + possessions[item] + '</span></button>'
    ).join('') + Array.from({ length: 4 - items.length }, () =>
      '<div class="slot empty" aria-hidden="true">' + Ink.icon('star') + '</div>').join('');
    lastBag = key;
  }
  element('item-total').textContent = items.length + (items.length === 1 ? ' item' : ' items');
  element('inventory').querySelectorAll('button').forEach((button) =>
    button.setAttribute('aria-pressed', button.dataset.item === shift.held ? 'true' : 'false'));
}

function renderShift() {
  renderRoom();
  renderDialogue();
  renderMailbag();
  const stage = deliveryStage();
  element('objective').textContent = objectives[stage];
  const meter = element('route-meter');
  meter.innerHTML = [0, 1, 2, 3].map((i) => '<span class="' + (i < stage ? 'done' : i === stage ? 'current' : '') + '"></span>').join('');
  meter.setAttribute('aria-label', stage + ' of 4 delivery steps complete');
  const sound = element('sound');
  sound.innerHTML = Ink.icon(shift.sound ? 'sound' : 'silent');
  sound.setAttribute('aria-pressed', String(shift.sound));
  sound.setAttribute('aria-label', shift.sound ? 'Mute sound' : 'Enable sound');
  sound.title = shift.sound ? 'Mute sound' : 'Enable sound';
  renderCloseup();
}
