/**
 * @name readchar
 * @version 1.0.0
 * @author MahdiDevRoom
 * @license MIT
 * @see https://github.com/MahdiDevRoom/readchar
 */

import { stdin } from 'node:process';
import { emitKeypressEvents } from 'node:readline';
import { EventEmitter } from 'node:events';

// --- Types --------------------------------------------------------
export type Encoding =
  | 'ascii'
  | 'utf8'
  | 'utf-8'
  | 'utf16le'
  | 'utf-16le'
  | 'ucs2'
  | 'ucs-2'
  | 'base64'
  | 'base64url'
  | 'latin1'
  | 'binary'
  | 'hex';

interface Key {
  sequence?: string;
  name?: string;
  ctrl?: boolean;
  meta?: boolean;
  shift?: boolean;
}

export type ReadResult = {
  char: string | undefined;
  key: Key;
};

// --- Readchar -----------------------------------------------------
export default class Readchar {
  /* Version */
  static version = '1.0.0';

  /* Privet Values */
  static #emitter = new EventEmitter();
  static #handler?: (char: string | undefined, key: Key) => void;
  static #wasRaw = false;

  /* Privet Methods */
  static #start(encoding: Encoding) {
    emitKeypressEvents(stdin);

    Readchar.#wasRaw = stdin.isTTY ? stdin.isRaw : false;

    if (stdin.isTTY) stdin.setRawMode(true);

    stdin.setEncoding(encoding);
    stdin.resume();
  }

  static #restore() {
    if (stdin.isTTY) stdin.setRawMode(Readchar.#wasRaw);
    stdin.pause();
  }

  static #listen(callback: (char: string | undefined, key: Key) => void) {
    stdin.on('keypress', callback);
  }

  static #unlisten(callback: (char: string | undefined, key: Key) => void) {
    stdin.off('keypress', callback);
  }

  /* Publick Methods */
  static read(encoding: Encoding = 'utf8'): Promise<ReadResult> {
    Readchar.#start(encoding);

    return new Promise((resolve) => {
      const handler = (char: string | undefined, key: Key) => {
        Readchar.#unlisten(handler);
        Readchar.#restore();

        resolve({ char, key });
      };

      Readchar.#listen(handler);
    });
  }

  static createReader(encoding: Encoding = 'utf8') {
    let stopped = false;
    
    Readchar.#start(encoding);

    Readchar.#handler = (char, key) => {
      Readchar.#emitter.emit('keypress', char, key);
    };

    Readchar.#listen(Readchar.#handler);

    return {
      on: Readchar.#emitter.on.bind(Readchar.#emitter),
      once: Readchar.#emitter.once.bind(Readchar.#emitter),
      off: Readchar.#emitter.off.bind(Readchar.#emitter),

      stop: () => {
        if (stopped) return;

        stopped = true;

        if (Readchar.#handler) Readchar.#unlisten(Readchar.#handler);

        Readchar.#restore();

        Readchar.#emitter.emit('stop');
        Readchar.#emitter.removeAllListeners();
      }
    };
  }
}
