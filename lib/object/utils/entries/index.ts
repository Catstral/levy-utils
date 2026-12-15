import { createUtilConfig } from "../../../config";
import type { AnyRecord } from "../../../types";

export type Entries<T extends object> = {
	[K in keyof T]: [K, T[K]];
}[keyof T][];

export interface EntriesUtilConfig {
	[key: string]: never;
}

/**
 * Converts an object into a types version of `Object.entries`.
 */
export function entries<const T extends AnyRecord>(value: T): Entries<T> {
	return Object.entries(value) as Entries<T>;
}

entries.config = createUtilConfig<EntriesUtilConfig>({});
