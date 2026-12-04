import { useState, type FormEvent } from "react";
import { AppShell } from "@/shared/components/AppShell";
import { DataTable } from "@/shared/components/DataTable";
import { Pill } from "@/shared/components/Pill";
import { Button } from "@/shared/components/Button";
import { SidePanel } from "@/shared/components/SidePanel";
import { SelectField, TextAreaField } from "@/shared/components/FormControls";
import { useAuth } from "@/shared/auth/AuthContext";
import { useApiData } from "@/shared/lib/useApiData";
import { getContactRequests, updateContactRequestStatus } from "@/shared/api/contactRequests";
import type { ContactRequestResponse, LeadStatus } from "@/shared/api/types";
import { useLanguage } from "@/shared/i18n/LanguageContext";
import type { TranslationKey } from "@/shared/i18n/translations";
import { usePlatformAdminShell } from "@/shared/lib/appShellProps";

type Filter = "active" | LeadStatus | "all";

const STATUSES: LeadStatus[] = ["Open", "InProgress", "Closed"];

const STATUS_LABEL: Record<LeadStatus, TranslationKey> = {
  Open: "leadOpen",
  InProgress: "leadInProgress",
  Closed: "leadClosed",
};

const STATUS_VARIANT: Record<LeadStatus, "success" | "warning" | "neutral"> = {
  Open: "success",
  InProgress: "warning",
  Closed: "neutral",
};

const NOTE_MAX = 2000;

const when = (iso: string) => new Date(iso).toLocaleString();

function StatusPill({ status }: { status: LeadStatus }) {
  const { t } = useLanguage();
  return <Pill variant={STATUS_VARIANT[status]}>{t(STATUS_LABEL[status])}</Pill>;
}

/** Demo requests from the landing page's form (table dbo.ContactRequests), newest first.
 *
 *  A request is Open, In progress or Closed. The default view hides the closed ones: the list
 *  is a to-do list. Every update carries a note (dbo.ContactRequestNotes), so each lead keeps
 *  its story: who was called, what they said, why it came back. */
export function ContactRequestsPage() {
  const { token } = useAuth();
  const { t } = useLanguage();
  const shell = usePlatformAdminShell();
  const [filter, setFilter] = useState<Filter>("active");
  const [reload, setReload] = useState(0);
  const [selectedId, setSelectedId] = useState<number | null>(null);

  const state = useApiData(() => getContactRequests(token!), [token, reload], { keepPrevious: true });
  const all = state.status === "success" ? state.data : [];
  const rows = all.filter((r) =>
    filter === "all" ? true : filter === "active" ? r.status !== "Closed" : r.status === filter,
  );
  const selected = selectedId === null ? undefined : all.find((r) => r.id === selectedId);

  return (
    <AppShell {...shell}>
      <h1 className="page-title" style={{ marginBottom: "var(--space-4)" }}>
        {t("contactRequestsTitle")}
      </h1>
      <div className="filter-bar" style={{ marginBottom: "var(--space-3)" }}>
        <select value={filter} onChange={(e) => setFilter(e.target.value as Filter)}>
          <option value="active">{t("contactFilterActive")}</option>
          {STATUSES.map((s) => (
            <option key={s} value={s}>
              {t(STATUS_LABEL[s])}
            </option>
          ))}
          <option value="all">{t("contactFilterAll")}</option>
        </select>
      </div>
      {state.status === "error" && <div className="field-error">{t("contactRequestsFailed")}</div>}
      <DataTable
        loading={state.status === "loading"}
        rows={rows}
        rowKey={(r) => r.id}
        emptyMessage={t("contactRequestsEmpty")}
        columns={[
          { header: t("colReceived"), render: (r) => when(r.createdAt), className: "mono" },
          {
            header: t("colEmail"),
            render: (r) => (r.email ? <a href={`mailto:${r.email}`}>{r.email}</a> : "—"),
          },
          {
            header: t("colPhone"),
            render: (r) =>
              r.phone ? (
                <a className="mono" href={`tel:${r.phone}`}>
                  {r.phone}
                </a>
              ) : (
                "—"
              ),
          },
          { header: t("colStatus"), render: (r) => <StatusPill status={r.status} /> },
          {
            header: "",
            render: (r) => (
              <div className="contact-actions">
                <Button size="sm" variant="secondary" onClick={() => setSelectedId(r.id)}>
                  {t("contactUpdateStatus")}
                  {r.notes.length > 0 && ` (${r.notes.length})`}
                </Button>
              </div>
            ),
          },
        ]}
      />

      {selected && (
        <UpdatePanel
          request={selected}
          onClose={() => setSelectedId(null)}
          onSaved={() => {
            setSelectedId(null);
            setReload((n) => n + 1);
          }}
        />
      )}
    </AppShell>
  );
}

interface UpdatePanelProps {
  request: ContactRequestResponse;
  onClose: () => void;
  onSaved: () => void;
}

/** The status and a note for this update, Save and Close, and below them the notes so far,
 *  newest first. */
function UpdatePanel({ request, onClose, onSaved }: UpdatePanelProps) {
  const { token } = useAuth();
  const { t } = useLanguage();
  const [status, setStatus] = useState<LeadStatus>(request.status);
  const [note, setNote] = useState("");
  const [error, setError] = useState<string | undefined>();
  const [saving, setSaving] = useState(false);

  async function save(event: FormEvent) {
    event.preventDefault();
    const text = note.trim();
    if (!text) {
      setError(t("contactNoteRequired"));
      return;
    }
    setSaving(true);
    try {
      await updateContactRequestStatus(token!, request.id, status, text);
      onSaved();
    } catch {
      setError(t("contactNoteFailed"));
      setSaving(false);
    }
  }

  return (
    <SidePanel title={`${t("contactUpdateStatus")} · ${request.email ?? request.phone ?? ""}`} onClose={onClose}>
      <form onSubmit={save} className="note-form">
        <SelectField
          label={t("colStatus")}
          value={status}
          onChange={(e) => setStatus(e.target.value as LeadStatus)}
          options={STATUSES.map((s) => ({ value: s, label: t(STATUS_LABEL[s]) }))}
        />
        <TextAreaField
          label={t("contactNoteLabel")}
          placeholder={t("contactNotePlaceholder")}
          value={note}
          maxLength={NOTE_MAX}
          autoFocus
          rows={4}
          error={error}
          onChange={(e) => {
            setNote(e.target.value);
            if (error) setError(undefined);
          }}
        />
        <div className="contact-actions">
          <Button type="submit" loading={saving}>
            {t("save")}
          </Button>
          <Button type="button" variant="secondary" onClick={onClose}>
            {t("close")}
          </Button>
        </div>
      </form>

      <div className="section-label">{t("notes")}</div>
      {request.notes.length === 0 ? (
        <p className="sub">{t("contactNotesEmpty")}</p>
      ) : (
        <ul className="note-list">
          {[...request.notes].reverse().map((n) => (
            <li key={n.id}>
              <div className="note-head">
                <span className="mono">{when(n.createdAt)}</span>
                <StatusPill status={n.status} />
              </div>
              <p>{n.text}</p>
            </li>
          ))}
        </ul>
      )}
    </SidePanel>
  );
}
