import type { ReplLogEntry } from "./runtime";

type StoredState = {
  exampleId: string;
  autoRun: boolean;
  drafts: Record<string, string>;
};

type InitialState = {
  exampleId: string;
  autoRun: boolean;
  code: string;
  needsLoad: boolean;
  cleanCode: string | null;
};

type InitialStateOptions = {
  storageKey: string;
  welcomeId: string;
  blankId: string;
  welcomeCode: string;
  hasExample: (id: string) => boolean;
  getTemplate: (id: string) => string | null;
};

function readStoredState(
  storageKey: string,
  defaultExampleId: string,
): StoredState | null {
  try {
    const raw = localStorage.getItem(storageKey);

    if (!raw) return null;

    const parsed = JSON.parse(raw) as Partial<StoredState> | null;

    if (!parsed || typeof parsed !== "object") return null;

    const drafts: Record<string, string> = {};

    if (parsed.drafts && typeof parsed.drafts === "object") {
      for (const [key, value] of Object.entries(parsed.drafts)) {
        if (typeof value === "string") drafts[key] = value;
      }
    }

    return {
      exampleId:
        typeof parsed.exampleId === "string"
          ? parsed.exampleId
          : defaultExampleId,
      autoRun: typeof parsed.autoRun === "boolean" ? parsed.autoRun : true,
      drafts,
    };
  } catch {
    return null;
  }
}

function writeStoredState(storageKey: string, state: StoredState) {
  try {
    localStorage.setItem(storageKey, JSON.stringify(state));
  } catch {
    // Storage can be unavailable in private or sandboxed contexts.
  }
}

function saveDraft(
  storageKey: string,
  exampleId: string,
  code: string,
  autoRun: boolean,
) {
  const stored = readStoredState(storageKey, exampleId);

  writeStoredState(storageKey, {
    exampleId: stored?.exampleId ?? exampleId,
    autoRun,
    drafts: { ...stored?.drafts, [exampleId]: code },
  });
}

function removeDraft(storageKey: string, exampleId: string) {
  const stored = readStoredState(storageKey, exampleId);

  if (!stored || stored.drafts[exampleId] === undefined) return;

  const drafts = { ...stored.drafts };

  delete drafts[exampleId];
  writeStoredState(storageKey, { ...stored, drafts });
}

function createInitialState(options: InitialStateOptions): InitialState {
  const stored = readStoredState(options.storageKey, options.welcomeId);
  const storedId = stored?.exampleId;
  const exampleId =
    storedId === options.welcomeId ||
    storedId === options.blankId ||
    (storedId !== undefined && options.hasExample(storedId))
      ? storedId
      : options.welcomeId;
  const saved = stored?.drafts[exampleId];
  const template = options.getTemplate(exampleId);

  return {
    exampleId,
    autoRun: stored?.autoRun ?? true,
    code: saved ?? template ?? options.welcomeCode,
    needsLoad: saved === undefined && template === null,
    cleanCode: saved === undefined ? template : null,
  };
}

function appendEntry<T extends ReplLogEntry>(entries: T[], entry: ReplLogEntry): T[] {
  if (entry.level === "clear") return [];

  const next = [...entries, entry as T];

  return next.length > 200 ? next.slice(-200) : next;
}

export {
  appendEntry,
  createInitialState,
  readStoredState,
  removeDraft,
  saveDraft,
  writeStoredState,
};
export type { InitialState, StoredState };
