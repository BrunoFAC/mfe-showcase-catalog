import type { z } from "zod";
/** Parses an RPC input with zod: the resolver receives typed data, invalid input answers 400. */
export declare const withValidInput: <TSchema extends z.ZodType>(schema: TSchema, data: unknown, resolve: (input: z.output<TSchema>) => Response | Promise<Response>) => Response | Promise<Response>;
