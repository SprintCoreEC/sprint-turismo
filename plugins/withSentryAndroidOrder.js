const { withAppBuildGradle } = require("expo/config-plugins");

module.exports = function withSentryAndroidOrder(config) {
  // Only registers an Android mod. iOS is configured by the official Sentry
  // plugin and withSentryIOSSymbols; it has no Gradle application order.
  return withAppBuildGradle(config, (mod) => {
    if (mod.modResults.language !== "groovy") {
      throw new Error(
        "La configuración Android de Sentry requiere build.gradle en Groovy.",
      );
    }
    const contents = mod.modResults.contents;
    const sentryPlugin =
      /^apply plugin:\s*["']io\.sentry\.android\.gradle["'][ \t]*\r?\n/gm;
    if (!sentryPlugin.test(contents)) return mod;
    const withoutSentry = contents.replace(sentryPlugin, "");
    const androidPlugin =
      /^apply plugin:\s*["']com\.android\.application["'][ \t]*\r?\n/m;
    if (!androidPlugin.test(withoutSentry)) {
      throw new Error(
        "No se encontró com.android.application para configurar Sentry.",
      );
    }
    // The Expo plugin prepends Sentry. AGP 6.23.0 defers Android configuration
    // via withPlugin, but logs a misleading app-module warning when applied
    // first. Normalize the order while full Gradle task equivalence is pending.
    mod.modResults.contents = withoutSentry.replace(
      androidPlugin,
      (match) => `${match}apply plugin: "io.sentry.android.gradle"\n`,
    );
    return mod;
  });
};
