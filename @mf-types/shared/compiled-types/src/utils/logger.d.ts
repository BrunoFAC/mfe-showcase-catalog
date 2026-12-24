declare const LOG_LEVEL_RANK: {
    readonly debug: 0;
    readonly log: 1;
    readonly warn: 2;
    readonly error: 3;
    readonly silent: 4;
};
export type LogLevel = keyof typeof LOG_LEVEL_RANK;
/** Tagged console logger; the level comes from PUBLIC_LOG_LEVEL. Never log tokens or personal data. */
export declare const Logger: {
    debug: (area: string, message: string, details?: unknown) => void;
    error: (area: string, message: string, details?: unknown) => void;
    log: (area: string, message: string, details?: unknown) => void;
    warn: (area: string, message: string, details?: unknown) => void;
};
export {};
