# 📱 Mobile Testing

Mobile testing covers **native**, **hybrid** and **mobile web** apps on Android and iOS, across many devices, OS versions, screen sizes and network conditions.

## App types

| Type | Built with | How to automate |
|---|---|---|
| Native | Kotlin/Java (Android), Swift (iOS) | Appium, Espresso, XCUITest |
| Hybrid | Web view inside a native shell (Ionic, Cordova) | Appium (switch context to WEBVIEW) |
| Cross-platform | React Native, Flutter | Appium, Detox, Maestro, Flutter integration_test |
| Mobile web | A website in a mobile browser | Playwright device emulation, Appium |

## Tools

| Tool | Platforms | Notes |
|---|---|---|
| [Appium](https://appium.io) | Android, iOS, more | Cross-platform, WebDriver protocol, any language |
| [Espresso](https://developer.android.com/training/testing/espresso) | Android | Google's fast in-process framework |
| [XCUITest](https://developer.apple.com/documentation/xctest) | iOS | Apple's native UI testing |
| [Maestro](https://maestro.dev) | Android, iOS | Simple YAML flows, quick to start |
| [Detox](https://wix.github.io/Detox/) | React Native | Gray-box, syncs with the app |

## 🚀 Appium quick start

```bash
npm install -g appium
appium driver install uiautomator2   # Android
appium driver install xcuitest       # iOS (macOS only)
appium                               # starts the server on :4723
```

Use [Appium Inspector](https://github.com/appium/appium-inspector) to explore the app and find locators.

### Example with WebdriverIO (TypeScript)

```ts
import { remote } from 'webdriverio';

const driver = await remote({
  hostname: 'localhost',
  port: 4723,
  capabilities: {
    platformName: 'Android',
    'appium:automationName': 'UiAutomator2',
    'appium:deviceName': 'Android Emulator',
    'appium:app': '/path/to/app.apk',
  },
});

await driver.$('~username').setValue('demo');      // ~ = accessibility id
await driver.$('~password').setValue('secret');
await driver.$('~login').click();
await expect(driver.$('~welcome')).toBeDisplayed();

await driver.deleteSession();
```

### Locator strategy (best first)

1. **Accessibility ID** (`~login`): cross-platform and fast
2. **ID / resource-id** (Android) or **name** (iOS)
3. Platform-native queries: `-android uiautomator`, `-ios predicate string`, `-ios class chain`
4. XPath: slowest and most brittle, last resort

## 📲 Mobile web with Playwright

Playwright emulates viewport, user agent, touch and device scale:

```ts
import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  projects: [
    { name: 'Mobile Chrome', use: { ...devices['Pixel 7'] } },
    { name: 'Mobile Safari', use: { ...devices['iPhone 15'] } },
  ],
});
```

Emulation is great for layout and flows, but it's not a real device. Test critical paths on real hardware too.

## Emulators, simulators and real devices

| | Pros | Cons |
|---|---|---|
| Android Emulator / iOS Simulator | Free, fast to reset, easy in CI | Not 100% real: no real camera, sensors, OEM quirks |
| Real devices (local) | True behaviour and performance | Cost, maintenance |
| Device clouds (BrowserStack, Sauce Labs, AWS Device Farm, LambdaTest) | Hundreds of devices on demand | Paid, slower feedback |

## What to test beyond functionality

- Interruptions: calls, notifications, app in background, low battery
- Network: offline, 3G, switching Wi-Fi ↔ mobile data
- Orientation changes and different screen sizes
- Permissions: allow, deny, revoke later
- Install, upgrade from an old version, uninstall
- Deep links and push notifications

## 📚 Learn more

- [Appium docs](https://appium.io/docs/en/latest/)
- [Android testing guide](https://developer.android.com/training/testing)
- [Playwright emulation](https://playwright.dev/docs/emulation)
