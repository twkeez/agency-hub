/** Shared with client components and server actions (not a "use server" module). */

export type ClientFormState = {
  ok: boolean;
  message: string;
};

export type BulkImportState = {
  ok: boolean;
  message: string;
  imported: number;
  skipped: number;
  errors: string[];
};

export const initialFormState: ClientFormState = { ok: false, message: "" };

export const initialBulkState: BulkImportState = {
  ok: false,
  message: "",
  imported: 0,
  skipped: 0,
  errors: [],
};
