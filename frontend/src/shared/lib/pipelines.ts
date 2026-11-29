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

/** One entry in the Call page's dropdown: a pipeline, and for Voice Live which Azure voice.
 *  ⚠ The voice names must be in VoiceLive:Voices on the server, which refuses anything else. */
export interface CallChoice {
  id: string;
  label: string;
  pipeline: CallPipeline;
  /** Set only for Voice Live — and only Voice Live takes a speaking rate. */
  voice?: string;
}

export const CALL_CHOICES: CallChoice[] = [
  { id: "openai", label: "OpenAI · gpt-realtime-2.1", pipeline: "OpenAiRealtime_2_1" },
  { id: "gemini", label: "Gemini · gemini-3.8-live", pipeline: "GeminiLive" },
  { id: "vl-emma", label: "Voice Live · Emma", pipeline: "AzureVoiceLive", voice: "en-US-Emma:DragonHDLatestNeural" },
  { id: "vl-banu", label: "Voice Live · Banu (az)", pipeline: "AzureVoiceLive", voice: "az-AZ-BanuNeural" },
  { id: "vl-andrew", label: "Voice Live · Andrew", pipeline: "AzureVoiceLive", voice: "en-US-Andrew:DragonHDLatestNeural" },
  { id: "vl-ava", label: "Voice Live · Ava", pipeline: "AzureVoiceLive", voice: "en-US-Ava:DragonHDLatestNeural" },
];
