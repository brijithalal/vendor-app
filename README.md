# Vendor Mini-App

A simple Android app where a vendor can add, view, search, edit and delete products with photos. Built with Expo, React Native and TypeScript.

## How to run

**APK:** download it from [Releases](https://github.com/brijithalal/vendor-app/releases/latest) and install it on an Android phone.

**From code:**

```bash
git clone https://github.com/brijithalal/vendor-app.git
cd vendor-app
npm install
npx expo start
```

Press `a` to open it on an Android emulator, or scan the QR code with Expo Go.

## Tradeoffs

- Products are saved on the phone, with no backend. It works offline but doesn't sync.
- I used React Context, not a state library, because the app is small.
- Photos are saved at their original size, not compressed.

## What I'd improve

- Add automated tests.
- Compress photos.
- Add a button to mark products Active or Inactive.
- Add a custom app icon and test on iOS.

## AI Notes

**Tool used:** Claude Code, heavily. It wrote almost all the code. I gave the requirements, tested the app and asked for changes.

**What the AI got wrong:**

1. **Splash screen:** it added one that doesn't show in Expo Go, where I was testing. I reported it, and we added one inside the app that shows in both.
2. **Product ID:** it showed the internal ID on the detail page, which means nothing to a vendor. I had it removed.
3. **Blurry photos:** it loaded sample photos at 300px, which looked blurry on the detail page. We changed them to 900px.

**What I learned:** A photo from the camera or gallery is first saved in a temporary folder, which Android can clear at any time. The app has to copy it to permanent storage, or the product could lose its photo later.
