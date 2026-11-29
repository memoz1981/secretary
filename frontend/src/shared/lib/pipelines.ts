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
  Unknown: {
    short: "—",
    enabled: false,
  },
};

export function pipelineLabel(pipeline: CallPipeline): string {
  return PIPELINE_INFO[pipeline]?.short ?? pipeline;
}
