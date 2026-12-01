import { useEffect, useRef, useState } from "react";
import { CallButton } from "@/shared/components/CallButton";
import { AppShell } from "@/shared/components/AppShell";
import { useAuth } from "@/shared/auth/AuthContext";
import { useBusinessShell } from "@/shared/lib/appShellProps";
import { useLanguage } from "@/shared/i18n/LanguageContext";
import { LiveVoiceCall, type LiveCallStatus } from "@/shared/lib/liveVoiceCall";
import { type Module } from "@/shared/api/types";
import { CALL_CHOICES, speechFor } from "@/shared/lib/pipelines";
import { AgentCard } from "@/shared/components/AgentCard";
import { CallChoiceControls } from "@/shared/components/CallChoiceControls";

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
  const [choice, setChoice] = useState(CALL_CHOICES[0]);
  const [rate, setRate] = useState(1);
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
      speechFor(choice, rate),
      choice.persona.name,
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
      {/* The operator in the corner, the controls centred — the button first, the choices
          under it. No hint text: the only line kept is the status once a call is placed — the
          timer, or why it failed. */}
      <div className="call-layout call-layout--paired">
        <AgentCard choice={choice} />

        <div className="call-controls">
          <CallButton
            inCall={inCall}
            connecting={status === "connecting"}
            onDial={startCall}
            onHangUp={endCall}
            dialLabel={t("callDial")}
            hangUpLabel={t("callHangUp")}
          />
          {status !== "idle" && <div className="call-status">{statusText[status]}</div>}
          <CallChoiceControls
            choice={choice}
            onChoiceChange={setChoice}
            rate={rate}
            onRateChange={setRate}
            disabled={locked}
            byPersona
          />
        </div>
      </div>
    </AppShell>
  );
}
