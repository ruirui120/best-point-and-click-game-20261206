const Voices = {
  rue: ['Rue', 'Night clerk'],
  you: ['You', 'Night carrier'],
  purl: ['Purl', 'Courier moth'],
  press: ['Sorting press', 'At the counter'],
};

function say(speaker, text, action = '', actionLabel = '') {
  shift.speech = { speaker, text, action, actionLabel };
}

function talkToRue() {
  shift.visits.rue++;
  if (shift.posted) {
    say('rue', 'Look at that. First light in that old tower since the flood.', 'replay', 'New shift');
  } else if (shift.stamped) {
    say('rue', 'That seal will hold. Give Purl the waybill, and mind her whiskers.');
  } else if (shift.decoded) {
    say('rue', 'Sun, tide, bell. I remember that walk. My mother used to take it with me.', 'showClue', 'Read again');
  } else if (shift.hasLetter) {
    say('rue', 'You have her letter. Try your moon lens on the paper. She always hid things in the grain.');
  } else {
    const intro = shift.visits.purl ? 'Purl knows the handwriting too. Here, see for yourself.' :
      shift.visits.rue > 1 ? 'Go on, carrier. I trust you with this one.' :
      'My mother drew the way home in the paper. Here, hold it up to your moon lens.';
    say('rue', intro, 'takeLetter', 'Take letter');
  }
}

function visitCourier() {
  shift.visits.purl++;
  if (shift.stamped) {
    say('purl', 'Purl feels the three raised marks with her feet. Her wings open.', 'send', 'Send letter');
  } else if (shift.hasLetter && shift.decoded) {
    say('you', 'She waits for the route in raised ink. A moth reads with her feet.');
  } else if (shift.visits.purl > 1) {
    say('rue', 'You two have met. Purl still needs a waybill she can feel in the dark.');
  } else {
    say('rue', 'That’s Purl. Six feet and every one of them can read a postmark.');
  }
}

function inspectMismatch(item, place) {
  if (place === 'rue') return talkToRue();
  if (place === 'purl' && item === 'letter') {
    say('you', 'Purl touches the smooth envelope, then taps the bare wood. She needs a stamped waybill.');
  } else if (place === 'purl') {
    visitCourier();
  } else if (item === 'lens') {
    say('you', 'The brass is polished enough. The lens was ground for reading watermarks in paper.');
  } else {
    say('you', 'The press would crush the letter. The blank waybill belongs under its foot.');
  }
}
