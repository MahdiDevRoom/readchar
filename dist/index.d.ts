import { EventEmitter } from 'node:events';
export type Encoding = 'ascii' | 'utf8' | 'utf-8' | 'utf16le' | 'utf-16le' | 'ucs2' | 'ucs-2' | 'base64' | 'base64url' | 'latin1' | 'binary' | 'hex';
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
export default class Readchar {
    #private;
    static version: string;
    static read(encoding?: Encoding): Promise<ReadResult>;
    static createReader(encoding?: Encoding): {
        on: <E extends string | symbol>(eventName: string | symbol, listener: (...args: any[]) => void) => EventEmitter<any>;
        once: <E extends string | symbol>(eventName: string | symbol, listener: (...args: any[]) => void) => EventEmitter<any>;
        off: <E extends string | symbol>(eventName: string | symbol, listener: (...args: any[]) => void) => EventEmitter<any>;
        stop: () => void;
    };
}
export {};
