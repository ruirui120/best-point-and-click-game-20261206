// The office stays open until Purl leaves. Every visit changes the same shift.
const routeDies = ['sun', 'tide', 'bell'];
const dieNames = { sun: 'Sun', tide: 'Tide', bell: 'Bell', leaf: 'Leaf' };
const possessions = { waybill: 'Blank waybill', lens: 'Moon lens', letter: 'Rue’s letter', marked: 'Sealed waybill' };

function openNightShift() {
  return {
    hasLetter: false, decoded: false, stamped: false, posted: false,
    visits: { rue: 0, purl: 0, press: 0 }, held: '', panel: '', impressions: [],
    loaded: false, pressMessage: '', sound: true,
    speech: { speaker: 'rue', text: 'The sea took Bellwether Street years ago. Tonight, a letter came for it.', action: 'talk', actionLabel: 'Continue' },
  };
}

let shift = openNightShift();

function inventoryItems() {
  if (shift.posted) return ['lens'];
  return [shift.stamped ? 'marked' : 'waybill', 'lens', ...(shift.hasLetter ? ['letter'] : [])];
}

function deliveryStage() {
  if (shift.posted) return 4;
  if (shift.stamped) return 3;
  if (shift.decoded) return 2;
  return shift.hasLetter ? 1 : 0;
}

function takeLetter() {
  if (shift.hasLetter) return;
  shift.hasLetter = true;
  shift.held = '';
  say('rue', 'There. The ink washed away, but a watermark runs deeper. Your lens should find it.');
  playCue('paper');
}

function readWatermark() {
  shift.decoded = true;
  shift.held = '';
  shift.panel = 'clue';
  say('you', 'Three landmarks, in order. I can stamp that route into a waybill.', 'showClue', 'Read again');
  playCue('reveal');
}

function selectMailbagItem(item) {
  if (!inventoryItems().includes(item)) return;
  if (shift.held === item) {
    putItemDown();
    return;
  }
  if ((item === 'lens' && shift.held === 'letter') || (item === 'letter' && shift.held === 'lens')) {
    readWatermark();
    return;
  }
  shift.held = item;
  playCue('paper');
  switch (item) {
    case 'waybill':
      say('you', 'Soft paper, still smooth. The sorting press can give it a route.');
      break;
    case 'marked':
      say('you', 'Three raised marks for six little feet. This goes to Purl.');
      break;
    case 'lens':
      say('you', shift.posted ? 'Dawn turns the blue glass gold.' : 'Through this blue glass, the grain of old paper shines like thread.');
      break;
    case 'letter':
      say('you', shift.decoded ? 'I can read the way home now.' : 'A seal like a thumbprint. Something shimmers just beneath the paper.',
        shift.decoded ? 'showClue' : 'inspect', 'Examine');
  }
}

function putItemDown() {
  if (!shift.held) return;
  say('you', 'Back in the mailbag.');
  shift.held = '';
}

function visitHotspot(place) {
  if (shift.posted) return;
  const held = shift.held;
  shift.held = '';
  if (place === 'press' && (!held || held === 'waybill' || held === 'marked')) {
    shift.visits.press++;
    if (shift.stamped) {
      say('press', 'A little ink dries on the brass. The waybill is ready for Purl.');
      return;
    }
    if (held === 'waybill') shift.loaded = true;
    shift.panel = 'press';
    playCue('tap');
  } else if (place === 'purl' && held === 'marked') {
    sendCourier();
  } else if (held) {
    inspectMismatch(held, place);
  } else if (place === 'rue') {
    talkToRue();
  } else if (place === 'purl') {
    visitCourier();
  }
}

function makeImpression(die) {
  if (!shift.loaded || shift.stamped || shift.impressions.length >= 3) return;
  shift.impressions.push(die);
  shift.pressMessage = '';
  playCue('stamp');
}

function pullPress() {
  if (shift.impressions.length !== 3) return;
  if (!shift.decoded) {
    shift.pressMessage = 'A route needs an address. Read the watermark in Rue’s letter first.';
    return;
  }
  if (shift.impressions.join() !== routeDies.join()) {
    shift.pressMessage = 'The route misses the tower. The dies spring back. Try the letter’s landmarks in order.';
    shift.impressions = [];
    playCue('miss');
    return;
  }
  shift.stamped = true;
  shift.panel = '';
  say('you', 'Sun, tide, bell. The route stands up from the paper, just high enough for moth feet.', 'holdMarked', 'Hold waybill');
  playCue('seal');
}

function sendCourier() {
  if (!shift.stamped || shift.posted) return;
  shift.posted = true;
  shift.held = '';
  say('rue', 'See that little light in the tower? She always left one on for me.', 'replay', 'New shift');
  playCue('flight');
}

function followDialogue() {
  if (shift.posted) {
    shift.panel = 'replay';
    return;
  }
  switch (shift.speech.action) {
    case 'talk': talkToRue(); break;
    case 'takeLetter': takeLetter(); break;
    case 'inspect': shift.panel = 'letter'; break;
    case 'showClue': shift.panel = 'clue'; break;
    case 'holdMarked': selectMailbagItem('marked'); break;
    case 'send': sendCourier(); break;
  }
}
