/**
 * @name readchar
 * @version 1.0.0
 * @author MahdiDevRoom
 * @license MIT
 * @see http://github.com/mahdiDevRoom/readchar
 */

// src/index.ts
import { stdin } from "node:process";
import { emitKeypressEvents } from "node:readline";
import { EventEmitter } from "node:events";

class Readchar {
  static version = "1.0.0";
  static #emitter = new EventEmitter;
  static #handler;
  static #wasRaw = false;
  static #start(encoding) {
    emitKeypressEvents(stdin);
    Readchar.#wasRaw = stdin.isTTY ? stdin.isRaw : false;
    if (stdin.isTTY)
      stdin.setRawMode(true);
    stdin.setEncoding(encoding);
    stdin.resume();
  }
  static #restore() {
    if (stdin.isTTY)
      stdin.setRawMode(Readchar.#wasRaw);
    stdin.pause();
  }
  static #listen(callback) {
    stdin.on("keypress", callback);
  }
  static #unlisten(callback) {
    stdin.off("keypress", callback);
  }
  static read(encoding = "utf8") {
    Readchar.#start(encoding);
    return new Promise((resolve) => {
      const handler = (char, key) => {
        Readchar.#unlisten(handler);
        Readchar.#restore();
        resolve({ char, key });
      };
      Readchar.#listen(handler);
    });
  }
  static createReader(encoding = "utf8") {
    let stopped = false;
    Readchar.#start(encoding);
    Readchar.#handler = (char, key) => {
      Readchar.#emitter.emit("keypress", char, key);
    };
    Readchar.#listen(Readchar.#handler);
    return {
      on: Readchar.#emitter.on.bind(Readchar.#emitter),
      once: Readchar.#emitter.once.bind(Readchar.#emitter),
      off: Readchar.#emitter.off.bind(Readchar.#emitter),
      stop: () => {
        if (stopped)
          return;
        stopped = true;
        if (Readchar.#handler)
          Readchar.#unlisten(Readchar.#handler);
        Readchar.#restore();
        Readchar.#emitter.emit("stop");
        Readchar.#emitter.removeAllListeners();
      }
    };
  }
}
export {
  Readchar as default
};
