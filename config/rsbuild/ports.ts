export const PORTS = {
	host: 3000,
	catalog: 3001,
	shared: 3002,
	orders: 3003,
} as const;

export type AppName = keyof typeof PORTS;
