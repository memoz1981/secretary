import { useLanguage } from "@/shared/i18n/LanguageContext";
import { CALL_CHOICES, takesSpeed, type CallChoice } from "@/shared/lib/pipelines";

/** Which pipeline answers — and on Voice Live with which Azure voice — plus the speaking rate.
 *
 * One component for every page that places a call, so the choices and the speed range cannot
 * differ between modules. One dropdown rather than a toggle per axis: these are the combinations
 * worth comparing, not a grid of every model against every voice. */
export function CallChoiceControls({
  choice,
  onChoiceChange,
  rate,
  onRateChange,
  disabled,
  byPersona = false,
}: {
  choice: CallChoice;
  onChoiceChange: (choice: CallChoice) => void;
  rate: number;
  onRateChange: (rate: number) => void;
  /** Locked while a call is up — voice and speed are set once per session. */
  disabled: boolean;
  /** List the operators by their Azerbaijani names instead of by pipeline and voice. */
  byPersona?: boolean;
}) {
  const { t } = useLanguage();

  return (
    <>
      <label className="filter-field">
        <span className="label">{t("callPipeline")}</span>
        <select
          value={choice.id}
          disabled={disabled}
          onChange={(e) => onChoiceChange(CALL_CHOICES.find((c) => c.id === e.target.value) ?? CALL_CHOICES[0])}
        >
          {CALL_CHOICES.map((option) => (
            <option key={option.id} value={option.id}>
              {byPersona ? `${option.persona.brand} – ${option.persona.name}` : option.label}
            </option>
          ))}
        </select>
      </label>

      {/* OpenAI and Voice Live take a speaking speed, Gemini does not — so the control is live
          only for those, and shown either way so the page does not change shape. */}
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
          disabled={disabled || !takesSpeed(choice)}
          onChange={(e) => onRateChange(Number(e.target.value))}
        />
      </label>
    </>
  );
}
