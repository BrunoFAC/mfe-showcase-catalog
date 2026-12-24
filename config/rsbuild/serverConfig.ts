import { type AppName, PORTS } from "./ports";
import { getLocalOrigin } from "./remoteUrl";

const HTTP_PROTOCOL = "http:";

/**
 * Dev servers bind to IPv4 loopback: on some Windows hosts "localhost" binds to ::1, which is
 * unreachable there. Browsers resolve http://localhost to 127.0.0.1 as well, so URLs stay the same.
 */
// DECISION: IPv6 loopback (::1) times out on the reference Windows host; dev servers bind to 127.0.0.1.
export const DEV_SERVER_HOST = "127.0.0.1";

/** Dev server of the host: its port, IPv4 loopback and SPA fallback for deep links. */
export const getHostServerConfig = () => ({
	host: DEV_SERVER_HOST,
	port: PORTS.host,
	historyApiFallback: true,
});

/** The host dev page, reached as http://localhost:3000 or http://127.0.0.1:3000. */
const HOST_DEV_ORIGINS = [
	getLocalOrigin("host"),
	`${HTTP_PROTOCOL}//${DEV_SERVER_HOST}:${PORTS.host}`,
];

/** Dev server of a remote: its own port and CORS restricted to the host dev origins (never "*"). */
export const getRemoteServerConfig = (name: AppName) => ({
	host: DEV_SERVER_HOST,
	port: PORTS[name],
	cors: { origin: HOST_DEV_ORIGINS },
});
