function handlePanelAction(action) {
  switch (action) {
    case 'close': shift.panel = ''; break;
    case 'reveal': readWatermark(); break;
    case 'clear':
      shift.impressions = [];
      shift.pressMessage = '';
      playCue('tap');
      break;
    case 'load':
      shift.loaded = true;
      shift.pressMessage = '';
      playCue('paper');
      break;
    case 'pull': pullPress(); break;
    case 'restart': {
      const previousSound = shift.sound;
      shift = openNightShift();
      shift.sound = previousSound;
      break;
    }
  }
}

function activateOfficeButton(event) {
  const button = event.target.closest('button');
  if (!button || button.disabled) return;
  const { place, item, die } = button.dataset;
  if (place) visitHotspot(place);
  else if (item) selectMailbagItem(item);
  else if (die) makeImpression(die);
  else if (button.dataset.do) handlePanelAction(button.dataset.do);
  else {
    switch (button.id) {
      case 'next': followDialogue(); break;
      case 'open-notes': shift.panel = 'notes'; break;
      case 'help': shift.panel = 'help'; break;
      case 'sound':
        shift.sound = !shift.sound;
        if (shift.sound) playCue('tap');
        break;
    }
  }
  renderShift();
  // A dialogue action that disappears hands keyboard focus to the next useful object.
  if (button.id === 'next' && button.hidden && !element('closeup').open) {
    (document.querySelector('[data-item=letter]') || element('inventory').querySelector('button')).focus({ preventScroll: true });
  }
}

function officeShortcuts(event) {
  if (event.repeat || event.altKey || event.ctrlKey || event.metaKey || element('closeup').open) return;
  const key = event.key.toLowerCase();
  if (key === 'escape') putItemDown();
  else if (key === 'i') {
    element('inventory').querySelector('button').focus();
    event.preventDefault();
    return;
  } else if (!shift.posted && ['1', '2', '3'].includes(key)) {
    const button = document.querySelectorAll('.hotspot')[Number(key) - 1];
    button.focus({ preventScroll: true });
    visitHotspot(button.dataset.place);
  } else return;
  event.preventDefault();
  renderShift();
}

setUpOffice();
renderShift();
document.addEventListener('click', activateOfficeButton);
document.addEventListener('keydown', officeShortcuts);
element('closeup').addEventListener('cancel', (event) => {
  event.preventDefault();
  shift.panel = '';
  renderShift();
});
element('closeup').addEventListener('click', (event) => {
  if (event.target !== element('closeup')) return;
  const box = event.target.getBoundingClientRect();
  if (event.clientX < box.left || event.clientX > box.right || event.clientY < box.top || event.clientY > box.bottom) {
    shift.panel = '';
    renderShift();
  }
});
