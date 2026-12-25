# readchar

A lightweight keyboard input library for Node.js, written in TypeScript.

## Installation

**Bun**
```bash
bun add github:MahdiDevRoom/readchar
```

**Npm**
```bash
npm install github:MahdiDevRoom/readchar
```

### Troubleshooting

#### npm 12.x:
```bash
npm install github:MahdiDevRoom/readchar --allow-git=all
```

Or

```bash
npm config set allow-git=all
npm i github:MahdiDevRoom/readchar
```

#### npm 11.x:
```bash
npm install github:MahdiDevRoom/readchar --userconfig=/dev/null
```

## Usage

### Read a single key

```ts
import Readchar from 'readchar';

const { char, key } = await Readchar.read();

console.log(char, key);
```

### Listen for keypress events

```ts
import Readchar from 'readchar';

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