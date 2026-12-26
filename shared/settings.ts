import { defineSettings } from "@getpaseo/plugin";
import { z } from "zod";

export const SnowDensitySchema = z.enum(["light", "medium", "heavy"]);
export type SnowDensity = z.infer<typeof SnowDensitySchema>;

export const WindSpeedSchema = z.enum(["calm", "gentle", "breezy"]);
export type WindSpeed = z.infer<typeof WindSpeedSchema>;

export const FairyLightsPlacementSchema = z.enum(["top-right", "full-width"]);
export type FairyLightsPlacement = z.infer<typeof FairyLightsPlacementSchema>;

export const FairyLightsPaletteSchema = z.enum(["amber-ice", "classic-xmas"]);
export type FairyLightsPalette = z.infer<typeof FairyLightsPaletteSchema>;

export const EffectsSettingsSchema = z.object({
  enabled: z.boolean().default(true),
  snowEnabled: z.boolean().default(true),
  snowDensity: SnowDensitySchema.default("medium"),
  windSpeed: WindSpeedSchema.default("gentle"),
  fairyLightsEnabled: z.boolean().default(true),
  fairyLightsPlacement: FairyLightsPlacementSchema.default("top-right"),
  fairyLightsPalette: FairyLightsPaletteSchema.default("amber-ice"),
  composerFrostEnabled: z.boolean().default(true),
  userBubbleSnowEnabled: z.boolean().default(true),
  litSnowEnabled: z.boolean().default(true),
  pointerWindEnabled: z.boolean().default(true),
  bottomDriftEnabled: z.boolean().default(true),
  codeBlockFrostEnabled: z.boolean().default(true),
  sidebarSnowEnabled: z.boolean().default(true),
  sendFlurryEnabled: z.boolean().default(true),
  protectCodeArea: z.boolean().default(true),
  onlyWhenThemeActive: z.boolean().default(false),
  respectReducedMotion: z.boolean().default(true),
});

export type EffectsSettings = z.infer<typeof EffectsSettingsSchema>;

export const DEFAULT_EFFECTS_SETTINGS: EffectsSettings = {
  enabled: true,
  snowEnabled: true,
  snowDensity: "medium",
  windSpeed: "gentle",
  fairyLightsEnabled: true,
  fairyLightsPlacement: "top-right",
  fairyLightsPalette: "amber-ice",
  composerFrostEnabled: true,
  userBubbleSnowEnabled: true,
  litSnowEnabled: true,
  pointerWindEnabled: true,
  bottomDriftEnabled: true,
  codeBlockFrostEnabled: true,
  sidebarSnowEnabled: true,
  sendFlurryEnabled: true,
  protectCodeArea: true,
  onlyWhenThemeActive: false,
  respectReducedMotion: true,
};

export const effectsSettings = defineSettings({
  id: "effects",
  scope: "host",
  version: 1,
  schema: EffectsSettingsSchema,
});
