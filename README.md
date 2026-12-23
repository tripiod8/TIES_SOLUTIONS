# Tyler's Corner

My all-in-one app: today, training, study and kanban. Expo and React Native, on Android.

## First-time setup (once)
You need Node 22 or newer and an [Expo account](https://expo.dev/signup).

```
npm install
npx eas-cli@latest login
npx eas-cli@latest init
npx eas-cli@latest update:configure -p android
npx eas-cli@latest build -p android --profile phone
```

1. If asked, let Expo generate a new Android keystore.
2. When the build finishes, open its link on your phone and install the APK. Android will ask you to allow installs from your browser.
3. Create a token at expo.dev under Access tokens. Save it in this repo as an Actions secret named `EXPO_TOKEN`.
4. Commit the changes to `app.json` and `eas.json` on a branch, then open and merge a pull request.

## After that
Merging to `main` sends the change to the phone. Open the app, tap **Check for update**, then restart.
Native changes need a new build. `CLAUDE.md` has the rules.
