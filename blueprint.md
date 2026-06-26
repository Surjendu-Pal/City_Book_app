
# CityBooks WebView App Blueprint

## Overview

This document outlines the architecture and features of a Flutter mobile application designed to display the Shopify store "CityBooks" (https://citybooks.in/) within a WebView. The app provides a seamless mobile experience for users to browse and interact with the store.

## Style, Design, and Features

### Version 1.0

- **UI Framework:** Flutter
- **Styling:** Material Design
- **Primary Color:** Blue (from the default theme)
- **Splash Screen:** A simple splash screen that displays the app icon for 2-3 seconds.
- **WebView:** The core of the app is a WebView that loads the Shopify store. The `flutter_inappwebview` package is used for its rich feature set.
- **Pull-to-Refresh:** Users can pull down to refresh the WebView content.
- **Loading Indicator:** A linear progress indicator is displayed at the top of the screen while the WebView is loading.
- **Connectivity Check:** The app detects if the user is offline and displays a custom "No Internet" screen.
- **Back Button Handling:** On Android, the back button navigates through the WebView history. If there is no history, the app will not exit.
- **Permissions:** The app requests necessary permissions for internet access.
- **App Icon:** A placeholder app icon is included in `assets/icon.png`.

## Current Plan

- **Task:** Create a complete Flutter mobile app that loads a Shopify store URL inside a WebView.
- **Status:** Completed.

