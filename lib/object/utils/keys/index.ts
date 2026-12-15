import { createUtilConfig } from "../../../config";
import type { AnyRecord } from "../../../types";

export interface KeysUtilConfig {
	[key: string]: never;
}

/**
 * Converts an object into a types version of `Object.keys`.
 */
export function keys<const T extends AnyRecord>(value: T): (keyof T)[] {
	return Object.keys(value);
}

keys.config = createUtilConfig<KeysUtilConfig>({});
