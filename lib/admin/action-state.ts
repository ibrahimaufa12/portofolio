export type AdminActionState = {
  status: "idle" | "error";
  message?: string;
  fieldErrors?: Record<string, string>;
};

export const initialAdminActionState: AdminActionState = { status: "idle" };
