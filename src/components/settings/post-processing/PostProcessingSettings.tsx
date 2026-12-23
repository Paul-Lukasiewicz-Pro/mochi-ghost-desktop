import React, { useEffect, useState } from "react";
import { useTranslation } from "react-i18next";
import { openUrl } from "@tauri-apps/plugin-opener";
import { Eye, EyeOff } from "lucide-react";
import { commands } from "@/bindings";
import { SettingContainer, SettingsGroup, Textarea } from "@/components/ui";
import { Button } from "../../ui/Button";
import { Input } from "../../ui/Input";
import { useSettings } from "../../../hooks/useSettings";

const PROVIDER_ID = "mistral";
const KEYS_URL = "https://console.mistral.ai/api-keys";

type KeyStatus =
  | "missing"
  | "saved"
  | "checking"
  | "valid"
  | "invalid"
  | "unreachable";

const STATUS_COLOR: Record<KeyStatus, string> = {
  missing: "text-warning",
  saved: "text-ink-2",
  checking: "text-ink-2",
  valid: "text-moss",
  invalid: "text-error",
  unreachable: "text-warning",
};

const MistralKey: React.FC = () => {
  const { t } = useTranslation();
  const { getSetting, refreshSettings } = useSettings();
  const savedKey = getSetting("post_process_api_keys")?.[PROVIDER_ID] ?? "";
  const [draft, setDraft] = useState(savedKey);
  const [visible, setVisible] = useState(false);
  const [check, setCheck] = useState<KeyStatus | null>(null);

  useEffect(() => setDraft(savedKey), [savedKey]);

  const status = check ?? (savedKey ? "saved" : "missing");

  const save = async (key: string) => {
    const result = await commands.changePostProcessApiKeySetting(
      PROVIDER_ID,
      key,
    );
    if (result.status === "error") {
      console.error("Failed to save the Mistral key:", result.error);
      return;
    }
    await refreshSettings();
    if (!key) {
      setCheck(null);
      return;
    }
    // Listing the models costs nothing and fails on a bad key.
    setCheck("checking");
    const models = await commands.fetchPostProcessModels(PROVIDER_ID);
    if (models.status === "ok") setCheck("valid");
    else setCheck(/\b40[13]\b/.test(models.error) ? "invalid" : "unreachable");
  };

  const trimmed = draft.trim();

  return (
    <SettingContainer
      title={t("settings.postProcessing.key.title")}
      description={t("settings.postProcessing.key.description")}
      descriptionMode="inline"
      layout="stacked"
      grouped={true}
    >
      <form
        className="space-y-2"
        onSubmit={(event) => {
          event.preventDefault();
          if (trimmed) void save(trimmed);
        }}
      >
        <div className="flex items-center gap-2">
          <div className="relative min-w-0 flex-1">
            <Input
              type={visible ? "text" : "password"}
              value={draft}
              onChange={(event) => {
                setDraft(event.target.value);
                setCheck(null);
              }}
              placeholder={t("settings.postProcessing.key.placeholder")}
              aria-label={t("settings.postProcessing.key.title")}
              autoComplete="off"
              spellCheck={false}
              className="w-full pe-10"
            />
            <button
              type="button"
              onClick={() => setVisible(!visible)}
              aria-label={t(
                visible
                  ? "settings.postProcessing.key.hide"
                  : "settings.postProcessing.key.show",
              )}
              className="absolute inset-y-0 end-3 flex cursor-pointer items-center text-ink-2 hover:text-text"
            >
              {visible ? <EyeOff size={16} /> : <Eye size={16} />}
            </button>
          </div>
          <Button
            type="submit"
            disabled={!trimmed || trimmed === savedKey || check === "checking"}
          >
            {t("settings.postProcessing.key.save")}
          </Button>
          {savedKey && (
            <Button
              type="button"
              variant="danger-ghost"
              onClick={() => void save("")}
            >
              {t("settings.postProcessing.key.delete")}
            </Button>
          )}
        </div>
        <div className="flex items-center justify-between gap-4 text-xs">
          <span role="status" className={STATUS_COLOR[status]}>
            {t(`settings.postProcessing.key.status.${status}`)}
          </span>
          <button
            type="button"
            onClick={() => void openUrl(KEYS_URL)}
            className="shrink-0 cursor-pointer text-ink-2 underline hover:text-text"
          >
            {t("settings.postProcessing.key.create")}
          </button>
        </div>
      </form>
    </SettingContainer>
  );
};

const SystemPrompt: React.FC = () => {
  const { t } = useTranslation();
  const { getSetting, refreshSettings } = useSettings();
  const selectedId = getSetting("post_process_selected_prompt_id");
  const prompt = getSetting("post_process_prompts")?.find(
    (p) => p.id === selectedId,
  );
  const saved = prompt?.prompt ?? "";
  const [draft, setDraft] = useState(saved);
  const [defaultPrompt, setDefaultPrompt] = useState<string | null>(null);

  useEffect(() => setDraft(saved), [saved]);
  useEffect(() => {
    void commands.getDefaultSystemPrompt().then(setDefaultPrompt);
  }, []);

  const save = async (text: string) => {
    if (!prompt) return;
    const result = await commands.updatePostProcessPrompt(
      prompt.id,
      prompt.name,
      text,
    );
    if (result.status === "error") {
      console.error("Failed to save the system prompt:", result.error);
      return;
    }
    await refreshSettings();
    setDraft(text);
  };

  const trimmed = draft.trim();

  return (
    <SettingContainer
      title={t("settings.postProcessing.prompt.title")}
      description={t("settings.postProcessing.prompt.description")}
      descriptionMode="inline"
      layout="stacked"
      grouped={true}
    >
      <Textarea
        value={draft}
        onChange={(event) => setDraft(event.target.value)}
        aria-label={t("settings.postProcessing.prompt.title")}
        className="block min-h-[260px] w-full leading-relaxed"
      />
      <div className="flex gap-2 pt-3">
        <Button
          onClick={() => void save(trimmed)}
          disabled={!trimmed || trimmed === saved}
        >
          {t("settings.postProcessing.prompt.save")}
        </Button>
        <Button
          variant="secondary"
          onClick={() => defaultPrompt && void save(defaultPrompt)}
          disabled={
            !defaultPrompt ||
            (saved === defaultPrompt && trimmed === defaultPrompt)
          }
        >
          {t("settings.postProcessing.prompt.reset")}
        </Button>
      </div>
    </SettingContainer>
  );
};

export const PostProcessingSettings: React.FC = () => {
  const { t } = useTranslation();

  return (
    <div className="max-w-3xl w-full mx-auto space-y-6">
      <SettingsGroup title={t("settings.postProcessing.title")}>
        <MistralKey />
      </SettingsGroup>
      <SettingsGroup title={t("settings.postProcessing.prompt.group")}>
        <SystemPrompt />
      </SettingsGroup>
    </div>
  );
};
