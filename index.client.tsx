import { settingsRpc } from "@getpaseo/plugin";
import type { PluginClientContext } from "@getpaseo/plugin/client";
import { messages } from "./client/i18n";
import { NordicFrostSettingsScreen } from "./client/settings-screen";
import {
  startNordicFrost,
  stopNordicFrost,
  triggerNordicFrostFlurry,
  updateNordicFrost,
} from "./client/web";
import {
  DEFAULT_EFFECTS_SETTINGS,
  type EffectsSettings,
  effectsSettings,
  EffectsSettingsSchema,
} from "./shared/settings";

export default function contribute(client: PluginClientContext) {
  let activeSettings: EffectsSettings = { ...DEFAULT_EFFECTS_SETTINGS };
  let disposed = false;

  const stopTheme = client.addTheme({
    id: "nordic-frost-christmas",
    name: messages.message("themeName"),
    appearance: "dark",
    colors: {
      background: "#0f1722",
      foreground: "#e8f4fb",
      raised: "#182230",
      control: "#223044",
      border: "#2d4057",
      accent: "#e69b4c",
      mutedForeground: "#8fa6bd",
      ring: "#b9dcf0",
      sidebar: "#0b121b",
      sidebarHover: "#15202e",
      sidebarSelected: "#1e2e42",
      surface3: "#202e40",
      surface4: "#2a3b52",
      foregroundExtraMuted: "#617890",
    },
  });

  const stopSettings = client.addSettingsScreen({
    id: "effects",
    title: messages.message("settingsTitle"),
    icon: "Snowflake",
    Component: NordicFrostSettingsScreen,
  });

  // Start immediately with Nordic Frost defaults so snow & twinkling lights appear right away.
  startNordicFrost(activeSettings);

  // Hydrate persisted host settings when available.
  const settingsContracts = settingsRpc(effectsSettings.id);
  const readAndApply = async () => {
    try {
      const res = await client.rpc(settingsContracts.read, {});
      if (disposed || res.status !== "ready") return;
      const parsed = EffectsSettingsSchema.safeParse(res.values);
      if (!parsed.success) return;
      activeSettings = parsed.data;
      updateNordicFrost(activeSettings);
    } catch {
      // Keep default visual settings if host RPC is temporarily unreachable.
    }
  };
  void readAndApply();

  const toggleSetting = async (patch: Partial<EffectsSettings>) => {
    try {
      const res = await client.rpc(settingsContracts.read, {});
      if (res.status !== "ready") {
        activeSettings = { ...activeSettings, ...patch };
        updateNordicFrost(activeSettings);
        return;
      }
      const parsed = EffectsSettingsSchema.safeParse(res.values);
      const current = parsed.success ? parsed.data : activeSettings;
      const next: EffectsSettings = { ...current, ...patch };
      activeSettings = next;
      updateNordicFrost(next);
      await client.rpc(settingsContracts.write, { revision: res.revision, values: next });
    } catch {
      activeSettings = { ...activeSettings, ...patch };
      updateNordicFrost(activeSettings);
    }
  };

  const stopCmdSnow = client.addCommandCenterItem({
    id: "toggle-snow",
    title: messages.message("cmdToggleSnow"),
    icon: "Snowflake",
    context: "global",
    keywords: ["snow", "christmas", "frost", "winter", "下雪", "圣诞"],
    onSelect: async () => {
      await toggleSetting({ snowEnabled: !activeSettings.snowEnabled });
    },
  });

  const stopCmdLights = client.addCommandCenterItem({
    id: "toggle-lights",
    title: messages.message("cmdToggleLights"),
    icon: "Sparkles",
    context: "global",
    keywords: ["lights", "fairy", "twinkle", "christmas", "彩灯", "闪烁"],
    onSelect: async () => {
      await toggleSetting({ fairyLightsEnabled: !activeSettings.fairyLightsEnabled });
    },
  });

  const stopCmdFlurry = client.addCommandCenterItem({
    id: "trigger-flurry",
    title: messages.message("cmdTriggerFlurry"),
    icon: "Wind",
    context: "global",
    keywords: ["flurry", "snow", "burst", "飘雪", "阵风"],
    onSelect: () => {
      triggerNordicFrostFlurry();
    },
  });

  return () => {
    disposed = true;
    stopCmdFlurry();
    stopCmdLights();
    stopCmdSnow();
    stopSettings();
    stopTheme();
    stopNordicFrost();
  };
}
