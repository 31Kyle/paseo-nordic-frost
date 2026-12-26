import { type PluginSurfaceProps, useSettings, useTranslation } from "@getpaseo/plugin/client";
import {
  ScrollView,
  SettingsAction,
  SettingsCard,
  SettingsSection,
  SettingsSelect,
  SettingsSwitch,
} from "@getpaseo/plugin/client/ui";
import { Text, View } from "react-native";
import {
  DEFAULT_EFFECTS_SETTINGS,
  type EffectsSettings,
  effectsSettings,
  type FairyLightsPalette,
  type FairyLightsPlacement,
  type SnowDensity,
  type WindSpeed,
} from "../shared/settings";
import { messages } from "./i18n";
import { triggerNordicFrostFlurry, updateNordicFrost } from "./web";

export function NordicFrostSettingsScreen({ theme, layout }: PluginSurfaceProps) {
  const { t } = useTranslation(messages);
  const state = useSettings(effectsSettings);
  const pad = layout.compact ? 16 : 24;

  if (state.status === "loading") {
    return (
      <View style={{ flex: 1, padding: pad, backgroundColor: theme.colors.surface0 }}>
        <Text style={{ color: theme.colors.foregroundMuted, fontSize: theme.fontSize?.base ?? 14 }}>
          {t("statusLoading")}
        </Text>
      </View>
    );
  }

  if (state.status === "error" || state.status === "invalid") {
    return (
      <View style={{ flex: 1, padding: pad, backgroundColor: theme.colors.surface0, gap: 12 }}>
        <Text style={{ color: theme.colors.statusDanger, fontSize: theme.fontSize?.base ?? 14 }}>
          {state.error}
        </Text>
        <SettingsAction
          label={t("resetLabel")}
          hint={t("resetHint")}
          actionLabel={t("resetAction")}
          onPress={() => void state.reset()}
        />
      </View>
    );
  }

  const values = state.values;
  const commit = (patch: Partial<EffectsSettings>) => {
    const next: EffectsSettings = { ...values, ...patch };
    updateNordicFrost(next);
    void state.save(next, state.revision);
  };

  return (
    <ScrollView
      style={{ flex: 1, backgroundColor: theme.colors.surface0 }}
      contentContainerStyle={{ padding: pad, gap: 20, maxWidth: 720 }}
    >
      <Text style={{ color: theme.colors.foregroundMuted, fontSize: theme.fontSize?.sm ?? 13 }}>
        {t("nativeNote")}
      </Text>

      {state.saveError ? (
        <Text style={{ color: theme.colors.statusDanger, fontSize: theme.fontSize?.sm ?? 13 }}>
          {t("statusSaveError")} {state.saveError}
        </Text>
      ) : null}

      <SettingsSection title={t("sectionGeneral")}>
        <SettingsCard>
          <SettingsSwitch
            label={t("enabledLabel")}
            hint={t("enabledHint")}
            value={values.enabled}
            onValueChange={(enabled) => commit({ enabled })}
          />
          <SettingsSwitch
            label={t("onlyThemeLabel")}
            hint={t("onlyThemeHint")}
            value={values.onlyWhenThemeActive}
            disabled={!values.enabled}
            onValueChange={(onlyWhenThemeActive) => commit({ onlyWhenThemeActive })}
          />
          <SettingsSwitch
            label={t("reducedMotionLabel")}
            hint={t("reducedMotionHint")}
            value={values.respectReducedMotion}
            disabled={!values.enabled}
            onValueChange={(respectReducedMotion) => commit({ respectReducedMotion })}
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title={t("sectionLights")}>
        <SettingsCard>
          <SettingsSwitch
            label={t("lightsEnabledLabel")}
            hint={t("lightsEnabledHint")}
            value={values.fairyLightsEnabled}
            disabled={!values.enabled}
            onValueChange={(fairyLightsEnabled) => commit({ fairyLightsEnabled })}
          />
          <SettingsSelect<FairyLightsPlacement>
            label={t("lightsPlacementLabel")}
            value={values.fairyLightsPlacement}
            disabled={!values.enabled || !values.fairyLightsEnabled}
            options={[
              { label: t("lightsTopRight"), value: "top-right" },
              { label: t("lightsFullWidth"), value: "full-width" },
            ]}
            onValueChange={(fairyLightsPlacement) => commit({ fairyLightsPlacement })}
          />
          <SettingsSelect<FairyLightsPalette>
            label={t("lightsPaletteLabel")}
            value={values.fairyLightsPalette}
            disabled={!values.enabled || !values.fairyLightsEnabled}
            options={[
              { label: t("paletteAmberIce"), value: "amber-ice" },
              { label: t("paletteClassic"), value: "classic-xmas" },
            ]}
            onValueChange={(fairyLightsPalette) => commit({ fairyLightsPalette })}
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title={t("sectionSnow")}>
        <SettingsCard>
          <SettingsSwitch
            label={t("snowEnabledLabel")}
            hint={t("snowEnabledHint")}
            value={values.snowEnabled}
            disabled={!values.enabled}
            onValueChange={(snowEnabled) => commit({ snowEnabled })}
          />
          <SettingsSelect<SnowDensity>
            label={t("snowDensityLabel")}
            value={values.snowDensity}
            disabled={!values.enabled || !values.snowEnabled}
            options={[
              { label: t("snowLight"), value: "light" },
              { label: t("snowMedium"), value: "medium" },
              { label: t("snowHeavy"), value: "heavy" },
            ]}
            onValueChange={(snowDensity) => commit({ snowDensity })}
          />
          <SettingsSelect<WindSpeed>
            label={t("windSpeedLabel")}
            value={values.windSpeed}
            disabled={!values.enabled || !values.snowEnabled}
            options={[
              { label: t("windCalm"), value: "calm" },
              { label: t("windGentle"), value: "gentle" },
              { label: t("windBreezy"), value: "breezy" },
            ]}
            onValueChange={(windSpeed) => commit({ windSpeed })}
          />
          <SettingsSwitch
            label={t("protectCodeLabel")}
            hint={t("protectCodeHint")}
            value={values.protectCodeArea}
            disabled={!values.enabled || !values.snowEnabled}
            onValueChange={(protectCodeArea) => commit({ protectCodeArea })}
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title={t("sectionComposer")}>
        <SettingsCard>
          <SettingsSwitch
            label={t("frostEnabledLabel")}
            hint={t("frostEnabledHint")}
            value={values.composerFrostEnabled}
            disabled={!values.enabled}
            onValueChange={(composerFrostEnabled) => commit({ composerFrostEnabled })}
          />
          <SettingsSwitch
            label={t("flurryEnabledLabel")}
            hint={t("flurryEnabledHint")}
            value={values.sendFlurryEnabled}
            disabled={!values.enabled}
            onValueChange={(sendFlurryEnabled) => commit({ sendFlurryEnabled })}
          />
          <SettingsSwitch
            label={t("userBubbleSnowLabel")}
            hint={t("userBubbleSnowHint")}
            value={values.userBubbleSnowEnabled}
            disabled={!values.enabled}
            onValueChange={(userBubbleSnowEnabled) => commit({ userBubbleSnowEnabled })}
          />
          <SettingsSwitch
            label={t("litSnowLabel")}
            hint={t("litSnowHint")}
            value={values.litSnowEnabled}
            disabled={!values.enabled}
            onValueChange={(litSnowEnabled) => commit({ litSnowEnabled })}
          />
          <SettingsSwitch
            label={t("pointerWindLabel")}
            hint={t("pointerWindHint")}
            value={values.pointerWindEnabled}
            disabled={!values.enabled}
            onValueChange={(pointerWindEnabled) => commit({ pointerWindEnabled })}
          />
          <SettingsSwitch
            label={t("bottomDriftLabel")}
            hint={t("bottomDriftHint")}
            value={values.bottomDriftEnabled}
            disabled={!values.enabled}
            onValueChange={(bottomDriftEnabled) => commit({ bottomDriftEnabled })}
          />
          <SettingsSwitch
            label={t("codeBlockFrostLabel")}
            hint={t("codeBlockFrostHint")}
            value={values.codeBlockFrostEnabled}
            disabled={!values.enabled}
            onValueChange={(codeBlockFrostEnabled) => commit({ codeBlockFrostEnabled })}
          />
          <SettingsSwitch
            label={t("sidebarSnowLabel")}
            hint={t("sidebarSnowHint")}
            value={values.sidebarSnowEnabled}
            disabled={!values.enabled}
            onValueChange={(sidebarSnowEnabled) => commit({ sidebarSnowEnabled })}
          />
        </SettingsCard>
      </SettingsSection>

      <SettingsSection title={t("sectionActions")}>
        <SettingsCard>
          <SettingsAction
            label={t("triggerFlurryLabel")}
            hint={t("triggerFlurryHint")}
            actionLabel={t("triggerFlurryAction")}
            disabled={!values.enabled}
            onPress={() => triggerNordicFrostFlurry()}
          />
          <SettingsAction
            label={t("resetLabel")}
            hint={t("resetHint")}
            actionLabel={t("resetAction")}
            disabled={state.saving}
            onPress={() => {
              void state.reset().then((ok) => {
                if (ok) updateNordicFrost(DEFAULT_EFFECTS_SETTINGS);
              });
            }}
          />
        </SettingsCard>
      </SettingsSection>
    </ScrollView>
  );
}
