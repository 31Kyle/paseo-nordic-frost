import type { PluginServerContext } from "@getpaseo/plugin/server";
import { effectsSettings } from "./shared/settings";

export default function contribute(server: PluginServerContext) {
  server.registerSettings(effectsSettings);
  return () => {};
}
