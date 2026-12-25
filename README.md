# readchar

A lightweight keyboard input library for Node.js, written in TypeScript.

## Installation

**Bun**
```bash
bun add @mahdidevroom/readchar
```

**Npm**
```bash
npm install @mahdidevroom/readchar
```

## Usage

### Read a single key

```ts
import Readchar from '@mahdidevroom/readchar';

const { char, key } = await Readchar.read();

console.log(char, key);
```

### Listen for keypress events

```ts
import Readchar from '@mahdidevroom/readchar';

const reader = Readchar.createReader();

reader.on('keypress', (char, key) => {
  console.log(char, key);

  if (key.name === 'escape') {
    reader.stop();
  }
});
```

### Stop the reader

```ts
reader.stop();
```
