import "@testing-library/jest-dom/vitest";
import { cleanup } from "@testing-library/react";
import { initialModalState, useModalStore } from "shared/stores";
import { afterEach } from "vitest";

const noop = () => undefined;

/** jsdom lacks matchMedia, ResizeObserver and scroll APIs, which Mantine and the layout use. */
const installDomShims = () => {
	Object.defineProperty(window, "matchMedia", {
		configurable: true,
		value: (query: string): MediaQueryList => ({
			addEventListener: noop,
			addListener: noop,
			dispatchEvent: () => false,
			matches: false,
			media: query,
			onchange: null,
			removeEventListener: noop,
			removeListener: noop,
		}),
		writable: true,
	});
	Object.defineProperty(window, "ResizeObserver", {
		configurable: true,
		value: function ResizeObserverShim() {
			return { disconnect: noop, observe: noop, unobserve: noop };
		},
		writable: true,
	});
	Element.prototype.scrollIntoView = noop;
	Object.defineProperty(window, "scrollTo", { configurable: true, value: noop, writable: true });
};

/** Vitest setup of this repo: jest-dom matchers, DOM shims, cleanup and modal reset after each test. */
export const setupTestEnvironment = () => {
	installDomShims();
	afterEach(() => {
		cleanup();
		useModalStore.setState(initialModalState);
	});
};
