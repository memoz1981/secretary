import { useEffect, useRef, useState } from "react";
import { CallButton } from "@/shared/components/CallButton";
import { AppShell } from "@/shared/components/AppShell";
import { useAuth } from "@/shared/auth/AuthContext";
import { useBusinessShell } from "@/shared/lib/appShellProps";
import { useLanguage } from "@/shared/i18n/LanguageContext";
import { LiveVoiceCall, type LiveCallStatus } from "@/shared/lib/liveVoiceCall";
import { type Module } from "@/shared/api/types";
import { CALL_CHOICES } from "@/shared/lib/pipelines";
import { AgentAvatar } from "@/shared/components/AgentAvatar";

const API_BASE_URL = import.meta.env.VITE_API_BASE_URL as string;

type PageStatus = "idle" | LiveCallStatus;


/** The demo call page: a microphone, a pipeline picker, and a line to dial.
 *
 * Shared plumbing rather than a module's own page — the mic and the pipeline comparison are
 * identical whoever answers. What differs is only which line it rings, so each module owns the
 * route and passes its own module here. A real caller never chooses; they dial a number. */
export function LiveCallPage({ module }: { module: Module }) {
  const { token } = useAuth();
  const { t } = useLanguage();
  const shell = useBusinessShell();
  const [status, setStatus] = useState<PageStatus>("idle");
  const [micDenied, setMicDenied] = useState(false);
  const [elapsedSeconds, setElapsedSeconds] = useState(0);
  // ⚠ The first offered choice, not a name written here — a default that does not follow the
  // list is a default that outlives the list.
  const [choiceId, setChoiceId] = useState(CALL_CHOICES[0].id);
  const [rate, setRate] = useState(1);
  const choice = CALL_CHOICES.find((c) => c.id === choiceId) ?? CALL_CHOICES[0];
  const callRef = useRef<LiveVoiceCall | null>(null);

  const inCall = status === "in-call";

  useEffect(() => {
    if (!inCall) return;
    setElapsedSeconds(0);
    const timer = window.setInterval(() => setElapsedSeconds((s) => s + 1), 1000);
    return () => window.clearInterval(timer);
  }, [inCall]);

  // Leaving the page mid-call must release the microphone, not keep streaming in the background.
  useEffect(() => {
    return () => {
      void callRef.current?.hangUp();
    };
  }, []);

  async function startCall() {
    if (!token) return;
    setMicDenied(false);
    const call = new LiveVoiceCall(
      API_BASE_URL,
      token,
      {
        onStatus: (next) => {
          setStatus(next);
          if (next === "ended" || next === "error") callRef.current = null;
        },
      },
      choice.pipeline,
      module,
      null,
      choice.voice ? { voice: choice.voice, rate } : null,
    );
    callRef.current = call;
    try {
      await call.start();
    } catch (error) {
      callRef.current = null;
      // Most common: the user denied microphone access.
      setMicDenied(error instanceof DOMException && error.name === "NotAllowedError");
      setStatus("error");
    }
  }

  async function endCall() {
    await callRef.current?.hangUp();
    callRef.current = null;
  }

  const statusText: Record<PageStatus, string> = {
    idle: t("callPressToDial"),
    connecting: t("callConnecting"),
    "in-call": `${t("callInProgress")} · ${Math.floor(elapsedSeconds / 60)}:${String(elapsedSeconds % 60).padStart(2, "0")}`,
    ended: t("callEnded"),
    error: micDenied ? t("callMicDenied") : t("callFailed"),
  };

  // Locked while a call is up — the sample rate is fixed when the audio context opens, so
  // switching mid-call would send the wrong rate, and voice and speed are set once per session.
  const locked = status === "connecting" || inCall;

  return (
    <AppShell {...shell}>
      {/* Identity left, controls right — a single band across the top rather than a centred
          column. */}
      <div className="call-layout">
        {/* Who you are calling. The agent has a name and a voice already; giving it a face
            makes this read as a person to reach rather than a feature to trigger. */}
        <div className="agent-card">
          <AgentAvatar />
          <h1 className="agent-name">Lamiya</h1>
          <div className="agent-role">{t("agentRole")}</div>
        </div>

        <div className="call-controls">
          {/* Which pipeline answers, and on Voice Live with which Azure voice. One dropdown
              rather than a toggle per axis: these are the combinations worth comparing, not a
              grid of every model against every voice. */}
          <label className="filter-field">
            <span className="label">{t("callPipeline")}</span>
            <select value={choiceId} disabled={locked} onChange={(e) => setChoiceId(e.target.value)}>
              {CALL_CHOICES.map((option) => (
                <option key={option.id} value={option.id}>
                  {option.label}
                </option>
              ))}
            </select>
          </label>

          {/* Only Azure voices take a speaking rate, so the control is live only for them —
              shown either way, so the page does not change shape between choices. */}
          <label className="filter-field">
            <span className="label">
              {t("callSpeed")} · {rate.toFixed(2)}×
            </span>
            <input
              type="range"
              min={0.5}
              max={1.5}
              step={0.05}
              value={rate}
              disabled={locked || !choice.voice}
              onChange={(e) => setRate(Number(e.target.value))}
            />
          </label>

          <CallButton
            inCall={inCall}
            connecting={status === "connecting"}
            onDial={startCall}
            onHangUp={endCall}
            dialLabel={t("callDial")}
            hangUpLabel={t("callHangUp")}
          />

          <div className="call-status">{statusText[status]}</div>
          {/* The instruction only earns its space before the call starts — once the line is
              open the status above it is the thing worth reading. */}
          {status === "idle" && <p className="call-hint">{t("callHint")}</p>}
        </div>
      </div>

    </AppShell>
  );
}
