import { readJson } from "./store";
import { DEFAULT_SETTINGS, type Settings } from "./settings-shared";

export type { Settings };
export const getSettings = async (): Promise<Settings> => ({ ...DEFAULT_SETTINGS, ...readJson<Partial<Settings>>("settings", {}) });
