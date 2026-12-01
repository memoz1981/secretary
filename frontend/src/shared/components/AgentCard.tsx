import { AgentAvatar } from "@/shared/components/AgentAvatar";
import { useLanguage } from "@/shared/i18n/LanguageContext";
import type { CallChoice } from "@/shared/lib/pipelines";

/** Who you are calling, in the call page's corner: the operator's face and name, and what is
 * really behind them — source, model, voice — under the name. Follows the dropdown, so the
 * person on the card is always the one that will answer. */
export function AgentCard({ choice }: { choice: CallChoice }) {
  const { t } = useLanguage();
  const persona = choice.persona;

  return (
    <div className="agent-card">
      <AgentAvatar gender={persona.gender} name={persona.name} />
      <h1 className="agent-name">{persona.name}</h1>
      <div className="agent-role">{t("agentRole")}</div>
      <div className="agent-engine">
        <div>{t("callEngineModel")}: {persona.source} · {persona.model}</div>
        <div>{t("callEngineAgent")}: {persona.voiceLabel}</div>
      </div>
    </div>
  );
}
