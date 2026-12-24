const DEVELOPMENT_ENV = "development";

/** True while Rsbuild runs the dev server (it sets NODE_ENV before loading the config). */
export const isDevelopment = () => process.env.NODE_ENV === DEVELOPMENT_ENV;
