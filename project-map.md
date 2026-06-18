# Project Map — Expo + NativeWind v5 (Tailwind CSS v4) Blueprint

> **Document Purpose:** This is a complete, self-contained AI-agent specification and project reconstruction guide. Any AI agent receiving this document can recreate the project from scratch with 100% accuracy — including folder structure, exact dependency versions, every configuration file, development workflow, hot-reload verification, and troubleshooting procedures.

---

## Table of Contents

1. [Project Identity](#1-project-identity)
2. [Technology Stack & Version Matrix](#2-technology-stack--version-matrix)
3. [Prerequisites](#3-prerequisites)
4. [Project Initialization](#4-project-initialization)
5. [Dependency Installation](#5-dependency-installation)
6. [Folder Structure](#6-folder-structure)
7. [Configuration Files (Full Code)](#7-configuration-files-full-code)
   - 7.1 [package.json](#71-packagejson)
   - 7.2 [app.json](#72-appjson)
   - 7.3 [babel.config.js](#73-babelconfigjs)
   - 7.4 [metro.config.js](#74-metroconfigjs)
   - 7.5 [postcss.config.mjs](#75-postcssconfigmjs)
   - 7.6 [global.css](#76-globalcss)
   - 7.7 [index.js](#77-indexjs)
   - 7.8 [App.js](#78-appjs)
   - 7.9 [.gitignore](#79-gitignore)
8. [Architecture & Design Decisions](#8-architecture--design-decisions)
9. [File Naming & Import Conventions](#9-file-naming--import-conventions)
10. [Development Workflow](#10-development-workflow)
11. [Hot-Reload & Fast Refresh Verification](#11-hot-reload--fast-refresh-verification)
12. [Known Issues & Fixes](#12-known-issues--fixes)
13. [Cache-Clearing Commands](#13-cache-clearing-commands)
14. [Validation Checkpoints](#14-validation-checkpoints)
15. [Final Testing Procedures](#15-final-testing-procedures)
16. [Appendix A: Why No tailwind.config.js](#appendix-a-why-no-tailwindconfigjs)
17. [Appendix B: Why No TypeScript](#appendix-b-why-no-typescript)
18. [Appendix C: Upgrading Dependencies](#appendix-c-upgrading-dependencies)
19. [Appendix D: Adding Expo Router Later](#appendix-d-adding-expo-router-later)

---

## 1. Project Identity

| Field | Value |
|---|---|
| **Project Name** | `nativewind-app` |
| **Template** | Expo Blank (SDK 56) |
| **Language** | JavaScript (ES2022+, JSX) |
| **Styling** | NativeWind v5 (CSS-first, Tailwind CSS v4) |
| **Navigation** | None (blank template — no Expo Router) |
| **Entry Point** | `index.js` → `App.js` |
| **Package Manager** | npm |
| **Managed Workflow** | Yes (Expo Go / Development Build) |

---

## 2. Technology Stack & Version Matrix

> **CRITICAL:** These are the exact resolved versions installed and verified to work together. Do not upgrade individual packages without testing the full matrix.

### Runtime Dependencies

| Package | Semver Range (package.json) | Resolved Version | Purpose |
|---|---|---|---|
| `expo` | `~56.0.12` | `56.0.12` | Expo SDK — managed workflow runtime |
| `expo-status-bar` | `~56.0.4` | `56.0.4` | Status bar control component |
| `react` | `19.2.3` | `19.2.3` | React core (pinned — Expo SDK 56 peer) |
| `react-native` | `0.85.3` | `0.85.3` | React Native framework (pinned — Expo SDK 56 peer) |
| `nativewind` | `^5.0.0-preview.4` | `5.0.0-preview.4` | Tailwind CSS for React Native (v5 CSS-first) |
| `react-native-css` | `^3.0.7` | `3.0.7` | CSS runtime for React Native (NativeWind peer) |
| `react-native-reanimated` | `^4.4.1` | `4.4.1` | Animation library (NativeWind peer for transitions) |
| `react-native-safe-area-context` | `^5.8.0` | `5.8.0` | Safe area insets (NativeWind peer) |
| `tailwindcss` | `^4.3.1` | `4.3.1` | Tailwind CSS v4 engine |
| `@tailwindcss/postcss` | `^4.3.1` | `4.3.1` | PostCSS plugin for Tailwind v4 |
| `postcss` | `^8.5.15` | `8.5.15` | CSS transformer |
| `lightningcss` | `^1.30.1` | `1.30.1` | CSS parser/transformer (critical version pin) |

### Dev Dependencies

| Package | Semver Range (package.json) | Resolved Version | Purpose |
|---|---|---|---|
| `babel-preset-expo` | `^56.0.15` | `56.0.15` | Babel preset for Expo SDK 56 |

### Tooling Versions (Host Machine)

| Tool | Minimum Version | Verified Version |
|---|---|---|
| **Node.js** | 20.x LTS or higher | 22.22.3 |
| **npm** | 10.x or higher | 10.9.8 |
| **Expo CLI** | Bundled with `expo` package | 56.1.16 (via `npx expo`) |

---

## 3. Prerequisites

Before starting, ensure the following are installed on the host machine:

```bash
# Verify Node.js (must be >= 20.x)
node -v
# Expected: v20.x.x or v22.x.x

# Verify npm (must be >= 10.x)
npm -v
# Expected: 10.x.x

# Verify Expo CLI availability
npx expo --version
# Expected: 56.x.x (bundled with expo package)
```

### Required Mobile Tooling (choose one or more)

- **Expo Go app** installed on a physical iOS or Android device
- **iOS Simulator** (macOS only — requires Xcode)
- **Android Emulator** (requires Android Studio)

---

## 4. Project Initialization

### Step 1: Create the Expo Blank Project

```bash
npx create-expo-app@latest nativewind-app --template blank@sdk-56
```

**Expected output:**
- A new directory `nativewind-app/` is created
- Contains: `App.js`, `app.json`, `package.json`, `babel.config.js`, `assets/`, `.gitignore`
- No `metro.config.js` yet (we create it later)
- No `tailwind.config.js` (not needed — see [Appendix A](#appendix-a-why-no-tailwindconfigjs))

### Step 2: Enter the Project Directory

```bash
cd nativewind-app
```

> **NOTE:** All subsequent commands assume you are inside the `nativewind-app/` directory.

---

## 5. Dependency Installation

> **CRITICAL:** Installation order matters. Expo-managed dependencies must be installed first via `npx expo install` to ensure correct peer dependency resolution.

### Step 1: Install NativeWind and its Peer Dependencies

```bash
npx expo install nativewind@preview react-native-css react-native-reanimated react-native-safe-area-context
```

**Why `npx expo install`?** Expo's install command resolves peer dependencies against the current SDK version, preventing version mismatches that cause build failures.

**What `@preview` resolves to:** At time of writing, `nativewind@preview` resolves to `5.0.0-preview.4`. The `@preview` tag is the distribution channel for NativeWind v5.

### Step 2: Install Tailwind CSS v4, PostCSS, and LightningCSS

```bash
npx expo install tailwindcss @tailwindcss/postcss postcss lightningcss
```

**Why `lightningcss` is listed explicitly:** NativeWind v5 and Tailwind CSS v4 both depend on `lightningcss`, but they may pull different versions transitively. Explicitly installing it ensures a single, compatible version (1.30.1) is resolved. Without this, you may encounter the notorious `global.css: failed to deserialize` error.

### Step 3: Verify No Peer Dependency Warnings

```bash
npx expo install --check
```

**Expected output:** No warnings or errors. If warnings appear about mismatched versions, resolve them before proceeding.

### Validation Checkpoint ①

```bash
# Verify all packages are installed
node -e "const deps = ['expo','nativewind','react-native-css','react-native-reanimated','react-native-safe-area-context','tailwindcss','@tailwindcss/postcss','postcss','lightningcss']; deps.forEach(d => { try { const p = require(d + '/package.json'); console.log(d + ': ' + p.version + ' ✓'); } catch(e) { console.log(d + ': MISSING ✗'); } });"
```

All packages should show `✓`.

---

## 6. Folder Structure

After all configuration files are created (Section 7), the project structure is:

```
nativewind-app/
├── .expo/                          # Expo internal cache (gitignored)
├── .git/                           # Git repository
├── assets/                         # Static assets (images, icons, splash)
│   ├── android-icon-background.png
│   ├── android-icon-foreground.png
│   ├── android-icon-monochrome.png
│   ├── favicon.png
│   ├── icon.png
│   └── splash-icon.png
├── node_modules/                   # Dependencies (gitignored)
├── .gitignore                      # Git ignore rules
├── App.js                          # Root application component
├── app.json                        # Expo application configuration
├── babel.config.js                 # Babel transpilation configuration
├── global.css                      # Tailwind CSS v4 directives + NativeWind theme
├── index.js                        # Application entry point
├── metro.config.js                 # Metro bundler configuration with NativeWind
├── package.json                    # Dependencies and scripts
├── package-lock.json               # Dependency lock file
├── postcss.config.mjs              # PostCSS configuration for Tailwind v4
└── project-map.md                  # This document
```

### Key Observations

- **No `tailwind.config.js`** — Tailwind CSS v4 is CSS-first; configuration is done via `global.css` (see [Appendix A](#appendix-a-why-no-tailwindconfigjs))
- **No `tsconfig.json`** — This project uses JavaScript (see [Appendix B](#appendix-b-why-no-typescript))
- **No `app/` directory** — Blank template uses single-file `App.js`, not file-based routing
- **No `nativewind.config.js`** — NativeWind v5 does not use a separate config file
- **`postcss.config.mjs`** uses `.mjs` extension — ESM module format is required by `@tailwindcss/postcss`

---

## 7. Configuration Files (Full Code)

Every file below must be created exactly as shown. Any deviation may break the NativeWind pipeline.

---

### 7.1 `package.json`

```json
{
  "name": "nativewind-app",
  "version": "1.0.0",
  "main": "index.js",
  "dependencies": {
    "@tailwindcss/postcss": "^4.3.1",
    "expo": "~56.0.12",
    "expo-status-bar": "~56.0.4",
    "lightningcss": "^1.30.1",
    "nativewind": "^5.0.0-preview.4",
    "postcss": "^8.5.15",
    "react": "19.2.3",
    "react-native": "0.85.3",
    "react-native-css": "^3.0.7",
    "react-native-reanimated": "^4.4.1",
    "react-native-safe-area-context": "^5.8.0",
    "tailwindcss": "^4.3.1"
  },
  "scripts": {
    "start": "expo start",
    "android": "expo start --android",
    "ios": "expo start --ios",
    "web": "expo start --web"
  },
  "private": true,
  "devDependencies": {
    "babel-preset-expo": "^56.0.15"
  }
}
```

#### Design Decisions

| Decision | Rationale |
|---|---|
| `"main": "index.js"` | Explicit entry point for `registerRootComponent` |
| `react` and `react-native` pinned (no `^`) | Prevents accidental minor upgrades that break Expo SDK compatibility |
| `lightningcss` in `dependencies` (not dev) | Must be available at Metro bundle time; NativeWind's PostCSS pipeline runs during bundling |
| No `"overrides"` field | Not needed when `lightningcss` is explicitly installed at the correct version; the override pattern is a fallback for when transitive deps pull wrong versions |
| `tailwindcss` and `@tailwindcss/postcss` in `dependencies` | These run during Metro bundling (not just build-time), so they must be available in production dependency graph |

---

### 7.2 `app.json`

```json
{
  "expo": {
    "name": "nativewind-app",
    "slug": "nativewind-app",
    "version": "1.0.0",
    "orientation": "portrait",
    "icon": "./assets/icon.png",
    "userInterfaceStyle": "light",
    "ios": {
      "supportsTablet": true
    },
    "android": {
      "adaptiveIcon": {
        "backgroundColor": "#E6F4FE",
        "foregroundImage": "./assets/android-icon-foreground.png",
        "backgroundImage": "./assets/android-icon-background.png",
        "monochromeImage": "./assets/android-icon-monochrome.png"
      }
    },
    "web": {
      "favicon": "./assets/favicon.png"
    }
  }
}
```

#### Design Decisions

| Decision | Rationale |
|---|---|
| No `"plugins"` array | NativeWind v5 does not require an Expo config plugin — it operates entirely through Metro + PostCSS |
| No `"scheme"` field | Not needed without deep linking or Expo Router |
| `"userInterfaceStyle": "light"` | Default from blank template; NativeWind dark mode is handled via `dark:` variant classes |

---

### 7.3 `babel.config.js`

```javascript
module.exports = function (api) {
  api.cache(true);
  return {
    presets: ["babel-preset-expo"],
  };
};
```

#### Design Decisions

| Decision | Rationale |
|---|---|
| **No `nativewind/babel` plugin** | NativeWind v5 does NOT use a Babel plugin. This is a breaking change from v4. All CSS transformations are handled by the Metro + PostCSS pipeline. Adding `nativewind/babel` here will cause errors. |
| **No `jsxImportSource`** | NativeWind v5 does not require JSX import source configuration. The `className` prop is handled at the Metro level. |
| `api.cache(true)` | Standard Expo optimization — caches the Babel config for faster rebuilds |

> **WARNING:** If you are migrating from NativeWind v4, you MUST remove both `"nativewind/babel"` from plugins and `jsxImportSource: "nativewind"` from the preset options. Leaving either one will cause compilation errors.

---

### 7.4 `metro.config.js`

```javascript
const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require("nativewind/metro");

const config = getDefaultConfig(__dirname);

module.exports = withNativeWind(config, { input: "./global.css" });
```

#### Design Decisions

| Decision | Rationale |
|---|---|
| `getDefaultConfig` from `"expo/metro-config"` | Uses Expo's pre-configured Metro defaults (asset extensions, transformer, resolver) |
| `withNativeWind` wrapper | Injects the NativeWind PostCSS pipeline into Metro's transformer chain. This is what enables Tailwind classes in `className` props. |
| `{ input: "./global.css" }` | Explicitly tells NativeWind where the CSS entry file is. While v5 documentation suggests this parameter is optional (auto-detected), explicitly setting it ensures deterministic behavior and prevents edge cases where the file isn't found. This is the safest approach. |
| CommonJS (`require`) | Metro config files must use CommonJS — Metro does not support ESM config files |

#### How It Works (Internal Pipeline)

```
className="bg-blue-500"  →  Metro detects .css import
                          →  PostCSS processes global.css via @tailwindcss/postcss
                          →  NativeWind transforms Tailwind utilities → RN StyleSheet
                          →  withNativeWind injects compiled styles into the bundle
                          →  className prop is resolved to StyleSheet at runtime
```

---

### 7.5 `postcss.config.mjs`

```javascript
export default {
  plugins: {
    "@tailwindcss/postcss": {},
  },
};
```

#### Design Decisions

| Decision | Rationale |
|---|---|
| `.mjs` extension (ESM) | `@tailwindcss/postcss` v4 is an ESM package; using CommonJS (`.js`) may cause module resolution errors |
| `"@tailwindcss/postcss": {}` | Tailwind v4's official PostCSS plugin. Replaces the old `tailwindcss` + `autoprefixer` combo from v3. No options needed — it reads from `global.css` directives. |
| No `autoprefixer` | Not needed — `@tailwindcss/postcss` handles vendor prefixing internally via LightningCSS |
| No `tailwindcss` plugin entry | In Tailwind v4, the PostCSS entry point is `@tailwindcss/postcss`, not `tailwindcss` directly |

---

### 7.6 `global.css`

```css
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css";
@import "nativewind/theme";
```

#### Line-by-Line Explanation

| Line | Purpose |
|---|---|
| `@import "tailwindcss/theme.css" layer(theme)` | Loads Tailwind v4's default design tokens (colors, spacing, typography, etc.) into the `theme` CSS layer |
| `@import "tailwindcss/preflight.css" layer(base)` | Loads CSS reset/normalization rules into the `base` layer. NativeWind translates applicable rules to React Native equivalents. |
| `@import "tailwindcss/utilities.css"` | Loads the utility class engine — this is what makes `bg-blue-500`, `flex-1`, `text-2xl`, etc. work |
| `@import "nativewind/theme"` | Loads NativeWind's React Native-specific theme overrides (e.g., mapping CSS properties to RN style properties, platform-specific adjustments) |

#### Custom Styles

Add custom CSS rules or `@source` directives below the imports:

```css
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css";
@import "nativewind/theme";

/* Custom source paths (only needed if files are outside the project root) */
/* @source "./src/components/**/*.{js,jsx,ts,tsx}"; */
/* @source "./src/screens/**/*.{js,jsx,ts,tsx}"; */

/* Custom theme overrides */
/* @theme {
  --color-brand: #3B82F6;
} */

/* Custom utility layers */
/* @layer utilities {
  .text-shadow-sm {
    text-shadow: 0 1px 2px rgba(0,0,0,0.1);
  }
} */
```

#### Content Paths (Source Detection)

In Tailwind CSS v4, content paths are auto-detected by scanning your project for files containing Tailwind class names. **You do NOT need a `content` array** as in Tailwind v3. The `@tailwindcss/postcss` plugin automatically scans:

- All `.js`, `.jsx`, `.ts`, `.tsx` files in the project root and subdirectories
- Excludes `node_modules/` automatically

If you need to explicitly include/exclude paths, use the `@source` directive in `global.css`:

```css
@source "./components/**/*.{js,jsx}";
@source "./screens/**/*.{js,jsx}";
```

---

### 7.7 `index.js`

```javascript
import { registerRootComponent } from 'expo';

import App from './App';

// registerRootComponent calls AppRegistry.registerComponent('main', () => App);
// It also ensures that whether you load the app in Expo Go or in a native build,
// the environment is set up appropriately
registerRootComponent(App);
```

#### Design Decisions

| Decision | Rationale |
|---|---|
| Separate `index.js` entry | The blank template uses `index.js` as the entry point (specified in `package.json` `"main"` field), which calls `registerRootComponent`. This is the standard Expo pattern for non-Router projects. |
| `global.css` is NOT imported here | The CSS import belongs in `App.js` (the root component), not the entry point. This ensures the CSS is processed in the component tree context. |

---

### 7.8 `App.js`

```javascript
import './global.css';
import { StatusBar } from 'expo-status-bar';
import { Text, View } from 'react-native';

export default function App() {
  return (
    <View className="flex-1 items-center justify-center bg-blue-500">
      <Text className=" font-bold text-yellow-500 text-2xl ">NativeWind v4 Fast Refresh Works!</Text>
      <StatusBar style="auto" />
    </View>
  );
}
```

#### Design Decisions

| Decision | Rationale |
|---|---|
| `import './global.css'` on line 1 | **MUST be the first import.** This triggers the PostCSS pipeline and makes all Tailwind utilities available to the component tree. Moving it below other imports may cause class resolution failures. |
| `className` prop on RN components | NativeWind v5 patches `View`, `Text`, and other core components to accept `className`. No wrapper components or special imports needed. |
| Named `function App()` (not arrow) | Named function exports work reliably with React Fast Refresh. Anonymous arrow function default exports (`export default () => {}`) can cause HMR to force full reloads instead of hot updates. |
| Components from `react-native` | Use standard React Native imports. NativeWind patches them at the Metro level — no need to import from `nativewind`. |

---

### 7.9 `.gitignore`

```gitignore
# Learn more https://docs.github.com/en/get-started/getting-started-with-git/ignoring-files

# dependencies
node_modules/

# Expo
.expo/
dist/
web-build/
expo-env.d.ts

# Native
.kotlin/
*.orig.*
*.jks
*.p8
*.p12
*.key
*.mobileprovision

# Metro
.metro-health-check*

# debug
npm-debug.*
yarn-debug.*
yarn-error.*

# macOS
.DS_Store
*.pem

# local env files
.env*.local

# typescript
*.tsbuildinfo

# generated native folders
/ios
/android
```

---

## 8. Architecture & Design Decisions

### Why NativeWind v5 (Not v4)?

| Aspect | NativeWind v4 | NativeWind v5 |
|---|---|---|
| **Tailwind CSS version** | v3 (config-file-based) | v4 (CSS-first) |
| **Babel plugin required?** | Yes (`nativewind/babel`) | No |
| **`jsxImportSource` required?** | Yes | No |
| **`tailwind.config.js` required?** | Yes | No (see [Appendix A](#appendix-a-why-no-tailwindconfigjs)) |
| **CSS variables support** | Limited | Full |
| **CSS layers support** | No | Yes |
| **Hot reload reliability** | Good | Good (with proper setup) |

### Why Tailwind CSS v4 (Not v3)?

- **CSS-first configuration** eliminates the need for `tailwind.config.js`
- **Built-in CSS layers** for better cascade control
- **`@theme` directive** for inline theme customization
- **`@source` directive** for explicit content path control
- **LightningCSS-powered** — faster compilation than PostCSS-only v3 pipeline

### Why JavaScript (Not TypeScript)?

The Expo blank template defaults to JavaScript. See [Appendix B](#appendix-b-why-no-typescript) for adding TypeScript.

---

## 9. File Naming & Import Conventions

### File Naming

| Category | Convention | Example |
|---|---|---|
| **Components** | PascalCase | `MyButton.js`, `ProfileCard.js` |
| **Screens** | PascalCase + `Screen` suffix | `HomeScreen.js`, `SettingsScreen.js` |
| **Utilities** | camelCase | `formatDate.js`, `apiClient.js` |
| **Constants** | camelCase or UPPER_SNAKE_CASE | `colors.js`, `API_ENDPOINTS.js` |
| **Config files** | kebab-case or dot notation | `metro.config.js`, `postcss.config.mjs` |
| **CSS files** | kebab-case | `global.css` |
| **Assets** | kebab-case | `splash-icon.png`, `icon.png` |

### Import Conventions

```javascript
// 1. CSS imports FIRST (only in App.js)
import './global.css';

// 2. React / React Native core
import { useState, useEffect } from 'react';
import { View, Text, Pressable, ScrollView } from 'react-native';

// 3. Expo packages
import { StatusBar } from 'expo-status-bar';
import * as Haptics from 'expo-haptics';

// 4. Third-party libraries
import { SafeAreaView } from 'react-native-safe-area-context';

// 5. Local components / screens / utils
import MyButton from './components/MyButton';
import { formatDate } from './utils/formatDate';
```

### Component Export Convention

```javascript
// ✅ CORRECT — Named function, default export
export default function MyComponent() {
  return <View className="flex-1" />;
}

// ✅ ALSO CORRECT — Named const, default export
const MyComponent = () => {
  return <View className="flex-1" />;
};
export default MyComponent;

// ❌ AVOID — Anonymous arrow default export (breaks Fast Refresh)
export default () => {
  return <View className="flex-1" />;
};
```

---

## 10. Development Workflow

### Starting the Development Server

```bash
# Standard start (with Expo Dev Menu)
npx expo start

# Start with cleared Metro cache (recommended after config changes)
npx expo start --clear
# or equivalently:
npx expo start -c

# Platform-specific shortcuts
npx expo start --ios      # Opens iOS Simulator
npx expo start --android  # Opens Android Emulator
npx expo start --web      # Opens in web browser
```

### Daily Development Loop

1. **Start the dev server:** `npx expo start`
2. **Open on device/simulator:** Press `i` (iOS), `a` (Android), or `w` (web) in the terminal
3. **Edit files** — changes to `.js`/`.jsx` files trigger Fast Refresh automatically
4. **Edit `className` props** — NativeWind detects Tailwind class changes and triggers style updates via the PostCSS pipeline
5. **Edit `global.css`** — Changes to custom CSS rules or theme overrides trigger a rebuild
6. **Edit `postcss.config.mjs`** or `metro.config.js` — **Requires full restart** (`Ctrl+C` → `npx expo start -c`)

### What Triggers What

| File Changed | Behavior |
|---|---|
| `App.js` or any `.js` component | Fast Refresh (component re-renders, state preserved) |
| `className` values in components | Fast Refresh (PostCSS re-processes affected utilities) |
| `global.css` | Full module reload (CSS re-compiles, components re-render) |
| `postcss.config.mjs` | **Requires manual restart** (Metro does not watch PostCSS config) |
| `metro.config.js` | **Requires manual restart** (Metro does not hot-reload its own config) |
| `babel.config.js` | **Requires manual restart + cache clear** (`npx expo start -c`) |
| `app.json` | **Requires manual restart** |
| `package.json` | **Requires `npm install` + restart** |
| Asset files (`.png`, `.jpg`) | Fast Refresh (Metro watches asset directories) |

---

## 11. Hot-Reload & Fast Refresh Verification

### Test Procedure

After starting the dev server with `npx expo start --clear`, perform these tests in order:

#### Test 1: Component Text Change

1. Open `App.js`
2. Change the `<Text>` content from `NativeWind v4 Fast Refresh Works!` to `Hello NativeWind!`
3. **Expected:** Text updates on device within 1–2 seconds, no full reload flash

#### Test 2: Tailwind Class Change (Background Color)

1. In `App.js`, change `bg-blue-500` to `bg-red-600`
2. **Expected:** Background color changes from blue to red within 1–2 seconds

#### Test 3: Tailwind Class Change (Text Styling)

1. In `App.js`, change `text-2xl` to `text-4xl` and `text-yellow-500` to `text-white`
2. **Expected:** Text becomes larger and changes color within 1–2 seconds

#### Test 4: Adding New Tailwind Classes

1. Add `rounded-lg p-8 shadow-lg` to the outer `<View>`'s `className`
2. **Expected:** View gains rounded corners and padding

#### Test 5: Global CSS Custom Rule

1. Add a custom class to `global.css`:
   ```css
   @layer utilities {
     .my-custom-bg {
       background-color: #10B981;
     }
   }
   ```
2. Use `className="my-custom-bg"` on a `<View>` in `App.js`
3. **Expected:** Green background appears after save

#### Test 6: New Component File

1. Create `components/Card.js`:
   ```javascript
   import { View, Text } from 'react-native';

   export default function Card({ title }) {
     return (
       <View className="bg-white rounded-xl p-4 m-2 shadow-md">
         <Text className="text-lg font-semibold text-gray-800">{title}</Text>
       </View>
     );
   }
   ```
2. Import and render `<Card title="Test" />` in `App.js`
3. **Expected:** Card component appears with white background, rounded corners, shadow

### Success Criteria

- All 6 tests pass without requiring a manual reload
- The terminal shows `Fast Refresh` messages (not `Full Reload`)
- No `global.css: failed to deserialize` errors in terminal
- No yellow warning boxes on device about "Fast Refresh failed"

---

## 12. Known Issues & Fixes

### Issue 1: `global.css: failed to deserialize; expected an object-like struct named Specifier, found ()`

**Cause:** Version mismatch in `lightningcss`. Multiple versions are resolved in the dependency tree — NativeWind expects one version, but Tailwind or PostCSS pulls another.

**Fix:**

Option A — Explicit install (recommended, already done in this project):
```bash
npx expo install lightningcss
```

Option B — Override in `package.json` (fallback):
```json
{
  "overrides": {
    "lightningcss": "1.30.1"
  }
}
```

Then:
```bash
rm -rf node_modules package-lock.json
npm install
npx expo start --clear
```

---

### Issue 2: Tailwind Classes Not Applying (White Screen / No Styles)

**Cause:** `global.css` is not imported, or imported in the wrong file.

**Fix:** Ensure `import './global.css';` is the **first line** in `App.js` (or your root layout component).

---

### Issue 3: Fast Refresh Falls Back to Full Reload

**Cause:** Anonymous default exports prevent React from tracking component identity.

**Fix:** Always use named function exports:

```javascript
// ❌ Triggers full reload
export default () => <View />;

// ✅ Enables Fast Refresh
export default function MyComponent() {
  return <View />;
}
```

---

### Issue 4: `className` Prop Has No Effect

**Cause:** `metro.config.js` is missing the `withNativeWind` wrapper.

**Fix:** Ensure `metro.config.js` wraps the config:

```javascript
module.exports = withNativeWind(config, { input: "./global.css" });
```

---

### Issue 5: Styles Work Initially But Stop Updating on Subsequent Saves

**Cause:** Metro cache corruption.

**Fix:**
```bash
# Stop the dev server (Ctrl+C), then:
npx expo start --clear
```

If persistent:
```bash
rm -rf node_modules/.cache
npx expo start --clear
```

---

### Issue 6: `babel-preset-expo` Version Mismatch Warning

**Cause:** The Babel preset version doesn't match the Expo SDK version.

**Fix:**
```bash
npx expo install --fix
```

---

### Issue 7: Error: `Cannot find module 'nativewind/metro'`

**Cause:** `nativewind` is not installed or the wrong version is installed.

**Fix:**
```bash
npx expo install nativewind@preview
```

---

### Issue 8: Expo Go Shows "Unsupported SDK Version" 

**Cause:** Expo Go app on the device is outdated.

**Fix:** Update Expo Go from the App Store / Google Play Store, or use a development build:
```bash
npx expo run:ios    # Local native build (requires Xcode)
npx expo run:android  # Local native build (requires Android Studio)
```

---

## 13. Cache-Clearing Commands

Use these commands when encountering stale cache issues:

```bash
# Clear Metro bundler cache
npx expo start --clear

# Clear Metro cache manually
rm -rf node_modules/.cache

# Clear Expo cache
rm -rf .expo

# Nuclear option: Clear everything and reinstall
rm -rf node_modules package-lock.json .expo
npm install
npx expo start --clear

# Clear watchman cache (if watchman is installed)
watchman watch-del-all 2>/dev/null

# Clear React Native cache (bare workflow only)
npx react-native start --reset-cache
```

### When to Clear Cache

| Scenario | Command |
|---|---|
| Changed `metro.config.js` | `npx expo start --clear` |
| Changed `babel.config.js` | `npx expo start --clear` |
| Changed `postcss.config.mjs` | `npx expo start --clear` |
| Added/removed dependencies | `rm -rf node_modules && npm install && npx expo start --clear` |
| Styles not updating after save | `npx expo start --clear` |
| Deserialization errors | Nuclear option (see above) |
| "Module not found" errors | `rm -rf node_modules/.cache && npx expo start --clear` |

---

## 14. Validation Checkpoints

Use these checkpoints throughout the setup process to catch issues early.

### Checkpoint A: After Project Creation (Section 4)

```bash
# Verify Expo project runs with default template
npx expo start
# Expected: QR code appears, app renders "Open up App.js to start working on your app!"
# Press Ctrl+C to stop
```

### Checkpoint B: After Dependency Installation (Section 5)

```bash
# Verify all NativeWind dependencies are installed
node -e "
const required = {
  'nativewind': '5.0.0',
  'react-native-css': '3.0.0',
  'tailwindcss': '4.3.0',
  '@tailwindcss/postcss': '4.3.0',
  'postcss': '8.5.0',
  'lightningcss': '1.30.0'
};
let ok = true;
Object.entries(required).forEach(([pkg, minVer]) => {
  try {
    const ver = require(pkg + '/package.json').version;
    console.log('✓ ' + pkg + ' @ ' + ver);
  } catch(e) {
    console.log('✗ ' + pkg + ' NOT FOUND');
    ok = false;
  }
});
if (!ok) process.exit(1);
console.log('\nAll dependencies OK.');
"
```

### Checkpoint C: After Configuration (Section 7)

```bash
# Verify all config files exist
for f in metro.config.js babel.config.js postcss.config.mjs global.css index.js App.js app.json package.json; do
  [ -f "$f" ] && echo "✓ $f" || echo "✗ $f MISSING"
done
```

### Checkpoint D: First Build

```bash
npx expo start --clear
# Expected:
# 1. Terminal shows "Metro waiting on exp://..."
# 2. No errors about global.css deserialization
# 3. No "Cannot find module" errors
# 4. App renders on device with blue background and yellow text
```

### Checkpoint E: Hot Reload (Section 11)

Run all 6 tests from Section 11. All must pass.

---

## 15. Final Testing Procedures

### Test Matrix

| Test | Platform | Method | Expected Result |
|---|---|---|---|
| Initial render | iOS Simulator | `npx expo start --ios` | Blue background, yellow bold text |
| Initial render | Android Emulator | `npx expo start --android` | Blue background, yellow bold text |
| Initial render | Physical device | Scan QR code with Expo Go | Blue background, yellow bold text |
| Hot reload (text) | All platforms | Edit text in `App.js` | Text updates in <2s |
| Hot reload (className) | All platforms | Change `bg-blue-500` to `bg-green-700` | Background changes in <2s |
| Hot reload (new file) | All platforms | Create + import new component | Component renders without restart |
| Custom CSS | All platforms | Add rule to `global.css` | Custom style applies after save |
| Cold start after cache clear | All platforms | `npx expo start --clear` | App renders correctly |

### Performance Baselines

| Metric | Expected |
|---|---|
| Initial Metro bundle time | 5–15 seconds (depends on hardware) |
| Fast Refresh update time | < 2 seconds |
| Full reload time | 3–8 seconds |
| `global.css` recompilation | < 1 second |

### Final Sign-Off Criteria

- [ ] App renders correctly on at least one platform
- [ ] All 6 hot-reload tests pass (Section 11)
- [ ] No terminal errors or warnings
- [ ] `npx expo start --clear` succeeds after full cache wipe
- [ ] All Tailwind utility classes produce visible styling
- [ ] Custom CSS rules in `global.css` are applied correctly
- [ ] Project runs without modifications after `git clone` + `npm install`

---

## Appendix A: Why No `tailwind.config.js`

**Tailwind CSS v4 is CSS-first.** The `tailwind.config.js` file is a Tailwind v3 artifact. In v4:

- **Theme customization** is done via `@theme {}` directives in `global.css`
- **Content paths** are auto-detected or set via `@source` directives in `global.css`
- **Plugins** are added via `@plugin` directives in `global.css`
- **Variants** are built-in and do not require config

Example — adding a custom color in Tailwind v4:

```css
/* global.css */
@import "tailwindcss/theme.css" layer(theme);
@import "tailwindcss/preflight.css" layer(base);
@import "tailwindcss/utilities.css";
@import "nativewind/theme";

@theme {
  --color-brand: #3B82F6;
  --color-brand-dark: #1E40AF;
}
```

This makes `bg-brand`, `text-brand-dark`, etc. available.

If you absolutely need a `tailwind.config.js` (e.g., for compatibility with a v3 plugin), Tailwind v4 supports it via:

```css
@config "./tailwind.config.js";
```

But this is not recommended for new projects.

---

## Appendix B: Why No TypeScript

The Expo blank template defaults to JavaScript. To add TypeScript:

1. Rename files: `App.js` → `App.tsx`, `index.js` → `index.ts`
2. Create `tsconfig.json`:
   ```json
   {
     "extends": "expo/tsconfig.base",
     "compilerOptions": {
       "strict": true
     }
   }
   ```
3. Install TypeScript:
   ```bash
   npx expo install typescript @types/react @types/react-native
   ```
4. Add NativeWind type declarations — create `nativewind-env.d.ts`:
   ```typescript
   /// <reference types="nativewind/types" />
   ```
5. Restart: `npx expo start --clear`

---

## Appendix C: Upgrading Dependencies

### Upgrading Expo SDK

```bash
# Check current SDK version
npx expo --version

# Upgrade to latest SDK
npx expo install expo@latest

# Fix all peer dependencies
npx expo install --fix

# Clear cache and test
npx expo start --clear
```

### Upgrading NativeWind

```bash
# Check for latest preview release
npm view nativewind versions --json | grep preview

# Upgrade
npx expo install nativewind@preview

# Clear cache and test
npx expo start --clear
```

### Upgrading Tailwind CSS

```bash
npx expo install tailwindcss@latest @tailwindcss/postcss@latest

# Clear cache and test
npx expo start --clear
```

> **WARNING:** Always test hot-reload after upgrading any dependency. Version mismatches between NativeWind, Tailwind, and LightningCSS are the #1 cause of build failures.

---

## Appendix D: Adding Expo Router Later

To add file-based routing to this blank template project:

1. Install Expo Router:
   ```bash
   npx expo install expo-router expo-linking expo-constants
   ```

2. Update `package.json` main field:
   ```json
   "main": "expo-router/entry"
   ```

3. Create `app/` directory with `_layout.js`:
   ```javascript
   import '../global.css';
   import { Stack } from 'expo-router';

   export default function RootLayout() {
     return <Stack />;
   }
   ```

4. Create `app/index.js`:
   ```javascript
   import { View, Text } from 'react-native';

   export default function HomeScreen() {
     return (
       <View className="flex-1 items-center justify-center bg-blue-500">
         <Text className="text-2xl font-bold text-white">Home</Text>
       </View>
     );
   }
   ```

5. Update `app.json` to add scheme:
   ```json
   {
     "expo": {
       "scheme": "nativewind-app"
     }
   }
   ```

6. Move `global.css` import from `App.js` to `app/_layout.js`

7. Delete `App.js` and `index.js` (no longer needed)

8. Restart: `npx expo start --clear`

---

> **Document Version:** 1.0.0  
> **Last Updated:** 2026-06-18  
> **Verified Against:** Expo SDK 56.0.12 · NativeWind 5.0.0-preview.4 · Tailwind CSS 4.3.1 · React Native 0.85.3 · React 19.2.3
