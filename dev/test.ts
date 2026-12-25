import Readchar from '../src';

console.log('Press keys (ESC to stop)...');

const reader = Readchar.createReader();

reader.on('keypress', (char, key) => {
  console.log({
    char,
    name: key.name,
    ctrl: key.ctrl,
    shift: key.shift,
    meta: key.meta,
  });

  if (key.name === 'escape') {
    reader.stop();
  }
});

reader.on('stop', () => {
  console.log('Reader stopped!');

  console.log({
    isRaw: process.stdin.isRaw,
    isPaused: process.stdin.isPaused(),
  });
});
