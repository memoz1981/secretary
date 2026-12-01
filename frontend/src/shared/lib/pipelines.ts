import type { CallPipeline } from "@/shared/api/types";

// One table so the Call page picker, the Call Log column and the Dashboard breakdown all name a
// pipeline the same way.

export interface PipelineInfo {
  /** Short label for a table cell or a toggle. */
  short: string;
  /** False for an option that is listed but cannot be dialled yet. Shown greyed out rather
   *  than hidden, so the picker does not change shape the day it ships. Must match
   *  VoicePipelineCatalog on the server — that is what actually refuses the call. */
  enabled: boolean;
}

export const PIPELINE_INFO: Record<CallPipeline, PipelineInfo> = {
  OpenAiRealtime_2_1: {
    short: "OpenAI · realtime 2.1",
    enabled: true,
  },
  GeminiLive: {
    short: "Gemini · Live",
    enabled: true,
  },
  AzureVoiceLive: {
    short: "Azure · Voice Live",
    enabled: true,
  },
  Unknown: {
    short: "—",
    enabled: false,
  },
};

export function pipelineLabel(pipeline: CallPipeline): string {
  return PIPELINE_INFO[pipeline]?.short ?? pipeline;
}

/** The operator a choice answers as: an Azerbaijani name for the dropdown, and what is really
 *  behind it, shown under the avatar once chosen. */
export interface AgentPersona {
  name: string;
  /** The short provider name the dropdown puts before the name, e.g. "Gemini". */
  brand: string;
  gender: "female" | "male";
  /** Who serves it, e.g. "Google Gemini". */
  source: string;
  /** The model's full name. */
  model: string;
  /** The provider's own name for the voice. */
  voiceLabel: string;
}

/** One entry in the Call page's dropdown: a pipeline, and for Voice Live which Azure voice.
 *  ⚠ The voice names must be in VoiceLive:Voices on the server, which refuses anything else. */
export interface CallChoice {
  id: string;
  label: string;
  pipeline: CallPipeline;
  /** Set only for Voice Live: which Azure voice. */
  voice?: string;
  persona: AgentPersona;
}

const VOICE_LIVE = "Azure Foundry Voice Live";

/** Whether the choice takes a speaking speed: OpenAI and Voice Live do, Gemini Live does not. */
export function takesSpeed(choice: CallChoice): boolean {
  return choice.pipeline !== "GeminiLive";
}

/** What the call is told about speed and voice, or null when it takes neither. */
export function speechFor(choice: CallChoice, rate: number): { voice?: string; rate: number } | null {
  return takesSpeed(choice) ? { voice: choice.voice, rate } : null;
}

export const CALL_CHOICES: CallChoice[] = [
  {
    id: "openai", label: "OpenAI · gpt-realtime-2.1", pipeline: "OpenAiRealtime_2_1",
    persona: { name: "Nigar", brand: "OpenAI", gender: "female", source: "OpenAI Realtime", model: "gpt-realtime-2.1", voiceLabel: "Marin" },
  },
  {
    id: "gemini", label: "Gemini · gemini-3.8-live", pipeline: "GeminiLive",
    persona: { name: "Lamiya", brand: "Gemini", gender: "female", source: "Google Gemini", model: "gemini-3.8-live", voiceLabel: "Aoede" },
  },
  {
    id: "vl-emma", label: "Voice Live · Emma", pipeline: "AzureVoiceLive", voice: "en-US-Emma:DragonHDLatestNeural",
    persona: { name: "Aynur", brand: "Voice Live", gender: "female", source: VOICE_LIVE, model: "gpt-realtime", voiceLabel: "en-US-Emma:DragonHDLatestNeural" },
  },
  {
    id: "vl-banu", label: "Voice Live · Banu (az)", pipeline: "AzureVoiceLive", voice: "az-AZ-BanuNeural",
    persona: { name: "Banu", brand: "Voice Live", gender: "female", source: VOICE_LIVE, model: "gpt-realtime", voiceLabel: "az-AZ-BanuNeural" },
  },
  {
    id: "vl-andrew", label: "Voice Live · Andrew", pipeline: "AzureVoiceLive", voice: "en-US-Andrew:DragonHDLatestNeural",
    persona: { name: "Anar", brand: "Voice Live", gender: "male", source: VOICE_LIVE, model: "gpt-realtime", voiceLabel: "en-US-Andrew:DragonHDLatestNeural" },
  },
  {
    id: "vl-ava", label: "Voice Live · Ava", pipeline: "AzureVoiceLive", voice: "en-US-Ava:DragonHDLatestNeural",
    persona: { name: "Aysel", brand: "Voice Live", gender: "female", source: VOICE_LIVE, model: "gpt-realtime", voiceLabel: "en-US-Ava:DragonHDLatestNeural" },
  },
];
