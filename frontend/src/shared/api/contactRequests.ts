import { apiFetch } from "@/shared/api/client";
import type { ContactRequestResponse, LeadStatus, SubmitContactRequest } from "@/shared/api/types";

/** Anonymous — the landing page's form. Answers 202 whether or not anything was saved. */
export function submitContactRequest(request: SubmitContactRequest) {
  return apiFetch<void>("/api/contact-requests", { method: "POST", body: request });
}

/** Platform admin only, newest first. */
export function getContactRequests(token: string) {
  return apiFetch<ContactRequestResponse[]>("/api/contact-requests", { token });
}

/** Every update carries a note; the API refuses one without. The status may be unchanged. */
export function updateContactRequestStatus(token: string, id: number, status: LeadStatus, note: string) {
  return apiFetch<ContactRequestResponse>(`/api/contact-requests/${id}/status`, {
    method: "PUT",
    body: { status, note },
    token,
  });
}
