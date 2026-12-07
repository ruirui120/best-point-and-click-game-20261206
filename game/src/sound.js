// Short original cues, synthesized on demand without audio files or timers for play.
let soundContext;
const cueNotes = {
  tap: [[330, .06]], paper: [[680, .045], [430, .04]],
  stamp: [[108, .12], [64, .1]], miss: [[170, .13], [125, .15]],
  reveal: [[392, .20], [523.25, .26], [659.25, .45]],
  seal: [[164.81, .12], [392, .18], [523.25, .35]],
  flight: [[293.66, .3], [392, .32], [493.88, .36], [587.33, .58], [783.99, .9]],
};

function playCue(name) {
  if (!shift.sound || !window.AudioContext) return;
  try {
    soundContext ||= new AudioContext();
    if (soundContext.state === 'suspended') soundContext.resume().catch(() => {});
    let start = soundContext.currentTime;
    for (const [pitch, duration] of cueNotes[name] || cueNotes.tap) {
      const voice = soundContext.createOscillator();
      const volume = soundContext.createGain();
      voice.type = name === 'stamp' || name === 'paper' ? 'triangle' : 'sine';
      voice.frequency.setValueAtTime(pitch, start);
      volume.gain.setValueAtTime(.0001, start);
      volume.gain.exponentialRampToValueAtTime(.085, start + .012);
      volume.gain.exponentialRampToValueAtTime(.0001, start + duration);
      voice.connect(volume).connect(soundContext.destination);
      voice.start(start);
      voice.stop(start + duration + .02);
      start += duration * .66;
    }
  } catch { /* The office can be played silently when audio is unavailable. */ }
}
