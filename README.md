# City Book App

City Book App is a Flutter mobile application that wraps the City Books Shopify store inside a native WebView experience. It provides app-like browsing, pull-to-refresh, loading progress, offline handling, and Android back-navigation support.

## Short Description

This project helps the City Books online store feel more natural on mobile devices by loading `https://citybooks.in/` inside a Flutter WebView app with connectivity checks and basic native app behavior.

## Problem Statement

Many Shopify stores work well in a browser but do not feel like dedicated mobile apps. Users may expect native navigation, refresh behavior, offline messaging, and app installation. City Book App provides a simple mobile wrapper that improves the browsing experience without rebuilding the store from scratch.

## Features

- Flutter WebView wrapper for the City Books store
- Loads `https://citybooks.in/`
- Pull-to-refresh support
- Linear page-loading progress indicator
- Offline screen when internet connectivity is unavailable
- Retry button for reconnection
- Android back button navigates WebView history
- JavaScript and DOM storage enabled
- Media permission handling for WebView content
- Native splash configuration
- Shopify PWA support files included in the repository

## Tech Stack

- Flutter
- Dart
- `flutter_inappwebview`
- `connectivity_plus`
- `flutter_native_splash`
- Android build tooling
- Shopify/PWA support assets

## Screenshots and Demo

Recommended screenshots to add:

- App splash screen
- Home page loaded inside the WebView
- Product listing or product detail page
- Pull-to-refresh/loading indicator
- Offline screen
- Android app icon on device

Suggested directory:

```text
docs/screenshots/
```

## Installation and Run Commands

### 1. Clone the repository

```bash
git clone https://github.com/Surjendu-Pal/City_Book_app.git
cd City_Book_app
```

### 2. Install Flutter dependencies

```bash
flutter pub get
```

### 3. Run on a connected device or emulator

```bash
flutter run
```

### 4. Build Android APK

```bash
flutter build apk --release
```

### 5. Run tests

```bash
flutter test
```

## Shopify PWA Files

The repository also includes a simple PWA bundle for Shopify integration:

- `manifest.json`
- `service-worker.js`
- `offline.html`
- `snippet-a2hs.liquid`
- `theme-instructions.txt`
- `logo-192.jpg`
- `logo-512.jpg`

See `README.txt` and `theme-instructions.txt` for Shopify theme installation notes.

## Folder Structure

```text
City_Book_app/
|-- android/
|-- assets/
|-- lib/
|   `-- main.dart
|-- test/
|-- web/
|-- pubspec.yaml
|-- manifest.json
|-- service-worker.js
|-- offline.html
|-- README.txt
|-- theme-instructions.txt
`-- README.md
```

## Future Roadmap

- Add branded splash screen and launcher icons
- Add screenshots and Play Store-style preview images
- Add external link handling for WhatsApp, phone, email, and payment links
- Add deep-link support for product URLs
- Add Firebase Analytics or privacy-friendly analytics
- Add push notification support if the store needs it
- Add CI workflow for Flutter analyze/test/build
- Add release notes and APK installation instructions

## Suggested GitHub Topics

`flutter`, `dart`, `webview`, `shopify`, `mobile-app`, `pwa`, `android`, `ecommerce`

## Author

Surjendu Pal

- GitHub: [@Surjendu-Pal](https://github.com/Surjendu-Pal)
- LinkedIn: [Surjendu Pal](https://www.linkedin.com/in/surjendu-pal-53b1a3318)

## License

No license file is currently included in this repository. Add a `LICENSE` file before reuse or redistribution. Also confirm that all store branding, logos, and Shopify assets are approved for public use.
