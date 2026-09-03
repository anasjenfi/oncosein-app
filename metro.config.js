const { getDefaultConfig } = require("expo/metro-config");
const path = require("path");
const fs = require("fs");

// Verify Ionicons.ttf is present at Metro startup time. If the file is missing
// or was accidentally deleted, this surfaces the problem immediately (with a
// clear message) instead of letting the app start and silently render CJK
// placeholder glyphs on Android.
const ioniconsTtf = path.resolve(__dirname, "assets/fonts/Ionicons.ttf");
if (!fs.existsSync(ioniconsTtf)) {
  console.error(
    "\n[OncoSein] ERROR: assets/fonts/Ionicons.ttf is missing!\n" +
    "Icons will render as CJK placeholder characters on Android.\n" +
    "Run: npx expo install @expo/vector-icons  (or restore the file from git)\n" +
    "Expected path: " + ioniconsTtf + "\n",
  );
}

module.exports = getDefaultConfig(__dirname);
