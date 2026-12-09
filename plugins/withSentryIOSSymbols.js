const { withXcodeProject } = require("expo/config-plugins");

module.exports = function withSentryIOSSymbols(config) {
  return withXcodeProject(config, (mod) => {
    const project = mod.modResults;
    for (const phase of [
      "Bundle React Native code and images",
      "Upload Debug Symbols to Sentry",
    ]) {
      const script = project.pbxItemByComment(
        phase,
        "PBXShellScriptBuildPhase",
      );
      const expectedScript = phase.startsWith("Bundle")
        ? "sentry-xcode.sh"
        : "sentry-xcode-debug-files.sh";
      if (!script?.shellScript?.includes(expectedScript)) {
        throw new Error(
          `Falta la fase iOS de Sentry: ${phase}. Registra withSentryIOSSymbols antes de @sentry/react-native/expo para ejecutar este ajuste después.`,
        );
      }
    }

    // The official plugin installs upload phases; make symbol generation
    // explicit for distribution builds so those phases receive real dSYMs.
    const application = project.getTarget("com.apple.product-type.application");
    if (!application)
      throw new Error("No se encontró el target iOS de la aplicación.");
    const list =
      project.pbxXCConfigurationList()[
        application.target.buildConfigurationList
      ];
    if (!list)
      throw new Error("No se encontraron configuraciones del target iOS.");
    for (const reference of list.buildConfigurations) {
      const configuration =
        project.pbxXCBuildConfigurationSection()[reference.value];
      if (!configuration || typeof configuration !== "object") continue;
      const name = String(configuration.name || "").replaceAll('"', "");
      if (!name || /debug/i.test(name)) continue;
      configuration.buildSettings ||= {};
      configuration.buildSettings.DEBUG_INFORMATION_FORMAT =
        '"dwarf-with-dsym"';
      configuration.buildSettings.GCC_GENERATE_DEBUGGING_SYMBOLS = "YES";
    }
    return mod;
  });
};
