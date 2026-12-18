# App Store release kit

Everything App Store Connect asks for, ready to paste. Fill these in under **App Store Connect → Apps → My Gym My Way** (renamed to Mettlebell in the next version).

## Go-live checklist

- [x] The repo is public and GitHub Pages serves `docs/`. Both URLs below opened on November 19, 2026.
- [x] The app links to the privacy policy and support page from **Me → About**. Apple requires this.
- [x] A TestFlight build installs and works on your iPhone. Version 1.3.0, build 11. Build 12 adds the Sources and safety screen and is the one to submit.
- [ ] On a real iPhone with Apple Health on, a locked phone keeps the timer, voice and Lock Screen countdown going. It worked in the simulator.
- [x] App information, pricing and the version page are filled in from this file. Description and notes updated December 14, 2026. Sign-in required is off.
- [x] Screenshots are uploaded. App Store Connect now asks for the 6.3-inch set (`store/screenshots/app-store/6.3-inch/`), uploaded December 14, 2026.
- [x] The App Privacy questionnaire is answered: Data Not Collected. See [App Privacy](#app-privacy-questionnaire).
- [x] The age rating questionnaire is answered. App Store Connect shows 9+.
- [x] The regulated medical device declaration is saved as No (App Compliance).
- [x] The App Review notes are pasted in. The screen recording is offered on request. See [App Review information](#app-review-information).
- [x] Build 12 is selected on the version page and submitted for review on December 14, 2026. Status: Waiting for Review.

## Name check (original name)

On October 15, 2026, I searched the US App Store and Google Play for "My Gym My Way".

- **Exact name:** no app uses it on either store.
- **Close names:** many apps start with "My Gym" or "MyGym". The closest are "My Gym Children's Fitness" (App Store) and several gym-management apps called "My Gym" (Google Play). "FIT my way" and "GymWay" are on Google Play.
- **Trademark risk:** "My Gym" is the brand of My Gym Enterprises, a children's fitness franchise. "My Gym My Way" is a longer phrase in a different market, but a trademark search on USPTO is worth doing before a public launch.

If App Store Connect says the name is taken when you create the record, keep "My Gym My Way" as the home-screen name and list it as something like "My Gym My Way: Home Workouts".

## Rename to Mettlebell for the next version

Status: renamed in the code on December 17, 2026. Not yet entered in App Store Connect. 1.3.0 shipped as "My Gym My Way". The name can change only with a new version.

**Why rename:** "My", "gym" and "way" are words that thousands of apps also match, so a new app with no ratings ranks below them. The name also overlaps with My Gym, a children's fitness franchise. The new name keeps the "M" so the icon stays the same.

### Name check, December 17, 2026

I searched the US App Store (iTunes Search API) and the web for each candidate.

| Candidate | App Store results | Web | Verdict |
| --- | --- | --- | --- |
| **Mettlebell** | 0 | No product or brand found | Recommended |
| Mightset | 0 | Close to "Mighty: Workout Tracker" and "Mindset Fitness" | Backup, easy to confuse |
| Mettle, Motiv8, Maxwell, Marbell | Existing apps use the exact name | | Rejected |
| Makeshift | Several "MakeShift" apps | | Rejected |

"Mettlebell" joins "mettle" and "kettlebell". It reads as strength training. One risk: people may read it as a typo for "kettlebell".

**USPTO search, December 17, 2026** (tmsearch.uspto.gov, wordmark search):

- "mettlebell" and "metalbell": no results. I tested the search box with "kettlebell" first, and it returned 95 results, so the empty results are real.
- "mettle": 114 results. Live marks in class 9 (software) or class 41 (training) are METTLE EVENTS (footraces), FORGING METTLE (business training), METTLEHAWK (pilot training), METTLEFORK (cooking), CODEMETTLE and AIRMETTLE (IT software), and METTLELITE (camera cases). None covers fitness apps or workout training.
- A plain METTLE mark for a men's health app (serial 98137953) and METTLE FITNESS (serial 85452561) exist, but both are dead.

This search is a screening check, not legal clearance. It does not cover state marks, unregistered use or other countries. Ask a trademark attorney if you plan to register the name.

### Proposed listing

| Field | Value | Length |
| --- | --- | --- |
| Name | Mettlebell: Home Gym Workouts | 29 / 30 |
| Subtitle | Strength plans for your gear | 28 / 30 |
| Home-screen name (`app.json` `name`) | Mettlebell | 10 |

Keywords (98 / 100). No word repeats the name or subtitle, because Apple counts each word once across all three fields.

```
tracker,log,program,dumbbell,kettlebell,lifting,hiit,rower,boxing,equipment,garage,weights,routine
```

Compared with 1.3.0: I removed "home", "strength" and "planner", because the name and subtitle now cover them. I added "equipment", "garage", "weights" and "routine".

### What changed and what stayed

I changed the visible name in `app.json`, the app source, the Siri intents, the widget, `README.md`, `PLAN.md`, the `docs/` website pages and `scripts/generate-sources-page.mjs`.

These stay the same on purpose: the bundle ID `com.pdavies.mygymmyway`, the `mygymmyway://` link scheme the widget uses, the Expo slug `my-gym-my-way`, and the website URLs. Changing any of them would break installed apps, the EAS project link or the store URLs.

### To ship the rename

1. Bump the version in `app.json` and build with EAS.
2. In App Store Connect, add the new version, then enter the name, subtitle and keywords from this section.
3. Upload the relabeled Train screenshot. I redrew the "MY GYM MY WAY" label as "METTLEBELL" in all three copies of it on December 17, 2026. No other screenshot shows the name.
4. Update the Google Play listing name.

## URLs

| Field | Value |
| --- | --- |
| Privacy Policy URL | https://pdavies88.github.io/my-gym-my-way/privacy/ |
| Support URL | https://pdavies88.github.io/my-gym-my-way/support/ |
| Marketing URL (optional) | https://pdavies88.github.io/my-gym-my-way/ |

These URLs assume the GitHub repo is `pdavies88/my-gym-my-way`. Change them if the repo name differs.

## App information

| Field | Value | Limit |
| --- | --- | --- |
| Name | Mettlebell: Home Gym Workouts | 30 |
| Subtitle | Strength plans for your gear | 30 |
| Primary category | Health & Fitness | |
| Secondary category | Sports | |
| Content rights | Yes, it shows third-party content: embedded YouTube videos, played through YouTube's own embedded player under YouTube's Terms of Service and credited to each channel | |
| Copyright | 2026 Preston Davies | |
| Price | Free | |

### Promotional text (170 characters, can change without review)

```
Workouts built from the gear you own. Log every set, follow a 4-week plan and see your progress. Free for real: no paywall, no account, no ads.
```

### Description (4,000 characters)

```
Mettlebell builds home workouts from the equipment you actually own, then helps you get stronger every week.

Tick off your gear once: dumbbells, a barbell, a rack, a bench, kettlebells, bands, a pull-up bar, a cable machine, a suspension trainer, a boxing bag or cardio machines. Bodyweight is always included. Every workout and every exercise fits what you have.

LOG EVERY SET, GET STRONGER EVERY WEEK
Log the weight and reps for each set with quick plus and minus buttons. The app shows what you did last time and suggests your next step: one more rep, or a little more weight once you hit the top of the range. Each exercise has a progress chart and your personal best.

FOLLOW A 4-WEEK PROGRAM
Choose 2 to 5 days a week and get a plan built from your equipment. The same workouts repeat each week so your weights can climb, the last week is lighter, and each week suggests a cardio session. A streak calendar keeps you going.

GENERATE OR BUILD A WORKOUT
Pick a focus (full body, upper, lower, push, pull, core or conditioning) and a length, and the app picks exercises you can do, balanced across movement patterns. Or hand-pick every move from a library of over 100 exercises, grouped by type or muscle.

GUIDED CARDIO
At least six timed sessions each for the rower, treadmill, boxing bag, kettlebell, TRX, bike, jump rope and no equipment. Try boxing and plyometric stations, or Tabatas that keep you moving the whole way. A full-screen timer tells you what to do and how hard to go, and a voice calls each move while your music keeps playing.

QUIET SESSIONS
15-minute morning and evening workouts with no jumping, so they won't wake the house. Full-body strength and stretching in one.

BOOTCAMP AT HOME
A class-style station workout in 30, 45 or 60 minutes, built from your cardio machines and a floor station of strength moves.

MOBILITY AND STRETCHING
A Recover tab with guided mobility and stretch sessions, including 5-minute versions of each.

APPLE HEALTH AND THE LOCK SCREEN
Turn on Apple Health to save finished sessions as workouts. Timed sessions then keep going with your phone locked, with the current move and countdown on the Lock Screen and in the Dynamic Island. The app only saves workouts. It never reads your health data.

CHALLENGES
Take on the 75-Day Commit (train, move outside and recover every day for 75 days) or the gentler 30-Day Soft Reset, with a rest day each week. Logged sessions tick off your daily tasks, and a calendar shows every day you've done.

REMINDERS AND CHECK-INS
Opt-in reminders on the days you choose, an evening check-in and a weekly check-in help you stay on track. All are off until you turn them on.

WIDGET AND SIRI
Start your next workout from the Home Screen widget, or say "Start my next workout in Mettlebell". Siri can start any guided session too, like Quiet morning.

SEE EVERY MOVE
Every exercise has step-by-step form cues and a short demonstration video from a fitness coach, so you know exactly what to do.

FREE. FOR REAL.
- No paywall, subscription or in-app purchases
- No ads
- No account or sign-up
- No analytics or tracking
- Works offline, except the exercise videos
- Your workouts, history and measurements stay on your phone

Mettlebell gives general fitness information for adults. It is not medical advice. Talk to a doctor before starting a new exercise program. The app's Sources and safety screen links every piece of training guidance to its published source.
```

### Keywords (100 characters, comma-separated, no spaces)

```
tracker,log,program,dumbbell,kettlebell,lifting,hiit,rower,boxing,equipment,garage,weights,routine
```

"home", "gym" and "workouts" are in the name, and "strength", "plans" and "gear" are in the subtitle. Apple indexes both, so do not repeat those words here. Swap words here freely, but leave out other companies' trademarks and pricing words such as "free" (guideline 2.3.7).

## App Privacy questionnaire

App Store Connect → **App Privacy → Get Started**.

1. **Do you or your third-party partners collect data from this app?** No.
2. Click **Publish**.

The label then shows "Data Not Collected".

**Review before submitting:** the exercise videos are YouTube embeds in a web view, in privacy-enhanced mode. YouTube receives the viewer's IP address and may record views. That is the standard YouTube embed, not a third-party SDK in the app, and the privacy policy discloses it. Re-read Apple's current App Privacy guidance before answering, in case it now counts embedded web players.

Why this answer:
- **Apple Health doesn't count as collection.** With the optional Apple Health switch on, the app writes workouts to HealthKit on the device. It never reads Health data and never sends it anywhere, so nothing is collected under Apple's definition. The privacy policy has an Apple Health section, which HealthKit apps need.
- **The user's data never leaves the device.** Equipment, workouts, history, height, weight and settings are stored only in the app's on-device storage. The app's network use is loading YouTube's embedded player for exercise videos and opening its own privacy and support pages.
- **No third-party code collects data.** The app has no analytics, crash reporting, advertising or tracking SDK.
- **Consistency:** the app's privacy manifest (`ios.privacyManifests` in `app.json`) declares no collected data types and no tracking, so the build and the label match. It lists the required-reason APIs that React Native and Expo modules use, taken from their own `PrivacyInfo.xcprivacy` files.

## Age rating

Answer **None** or **No** to every content question: violence, sexual content, profanity, drugs, gambling, horror and so on. Then answer:

| Question | Answer | Why |
| --- | --- | --- |
| Unrestricted web access | No | The app only loads YouTube's embedded player for exercise videos and opens its own privacy and support pages. Links out of the player open in the YouTube app or Safari. |
| User-generated content shared with others | No | Nothing is shared between users. |
| Messaging or chat | No | |
| Advertising | No | |
| Medical or treatment information | None | It shows exercises and a BMI number, not medical advice. |
| Health or wellness topics | Yes | It is a workout app with a BMI calculator. |

Apple updated this questionnaire in 2025, so the exact wording may differ. The expected result is the lowest age rating.

## App Review Guidelines check

Checked against the [App Store Review Guidelines](https://developer.apple.com/app-store/review/guidelines/) dated October 16, 2026, on November 29 and again on December 14, 2026. Apple has published no guideline changes since October 16.

| Guideline | What it asks | How the app meets it |
| --- | --- | --- |
| 1.4.1 | Disclose data and methods behind health numbers, and remind people to see a doctor | **Me → About → Sources and safety** explains and cites effort levels, heart rate zones, set suggestions, the program, weekly activity, Tabata, stretching, water and BMI, with a doctor reminder. It is linked from the BMI card, every cardio session, the program and each challenge, and `docs/sources/` mirrors it (`npm run generate:sources`). A test checks every source is an https link. Whatcha Eatin' was rejected for missing citations. |
| 1.4, 1.4.5 | Don't urge activities that risk physical harm, including challenges | Challenges show a doctor and safety notice before starting, say to rest when sick or hurt, let people scale tasks, and offer "Keep going" so a missed day never forces a restart. Water has no fixed amount. |
| 2.1, 2.3.1(a) | Complete builds; describe features specifically in the review notes | The notes cover HealthKit, the workout session, background audio, the Live Activity, the widget, Siri, reminders and challenges, with steps to reach each. |
| 2.3.3, 2.3.8, 2.3.9 | Screenshots show the app in use, suit 4+, and use material you have rights to | All eight are real screens. One shows a YouTube player frame credited to its channel; swap it for a scrolled view if Apple asks. |
| 2.3.7, 5.2.1, 4.1 | No trademarks in metadata; no copycat names | Challenges are "75-Day Commit" and "30-Day Soft Reset", with our own rules. "75 Hard" appears nowhere in the app, the listing or the keywords. |
| 2.5.4 | Background modes only for their purpose | "audio" plays spoken cues and chimes, only during a timed session with Apple Health on. The workout session keeps that session's timer running. The rejected `workout-processing` key is gone. |
| 2.5.9 | Don't alter standard switches | Cues play with the silent switch on, as workout apps do, and duck other audio. Volume buttons are untouched. |
| 2.5.11 | Siri phrases relate to the app | Every phrase includes the app name and starts the app's own workouts. |
| 2.5.16, 4.4 | Widgets and notifications relate to the app, no marketing | The widget shows the next workout and streak. Reminders are about the person's own training. |
| 4.2, 4.3 | Useful, not a simple timer or a copy | The notes lead with equipment-based planning, set logging, programs and challenges. Murmurlight was rejected under 4.3(a); this listing names what is specific to the app. |
| 4.5.4 | Notifications never required | Reminders are local, opt-in and off by default. Everything works without them. |
| 5.1.1(i) | Privacy policy in the app and in App Store Connect | Me → About links it. It covers Apple Health, reminders, check-ins and YouTube. |
| 5.1.1(ii), 5.1.3(i) | Clear purpose strings; disclose health data | The Health strings say the app only saves workouts and never reads. The policy names the data type: workouts. |
| 5.1.1(iv) | No manipulative permission requests | The Apple Health card says "Continue" and "Not now", not "Allow", and shows once. Reminder permission is asked only when a switch is turned on. Whatcha Eatin' was rejected for an "Allow" button. |
| 5.1.2(i) | Don't require system features | Nothing needs notifications or Health. |
| 5.1.3(ii) | No false Health data, no health data in iCloud | Only finished sessions are saved, with real start and end times. Discarded sessions are dropped. No iCloud or CloudKit storage. |
| 5.2.2, 5.2.3 | Rights to third-party content; no downloading from YouTube | Videos stream through YouTube's official embed under its terms, credited with a link. Nothing is downloaded or cached. |
| 5.6 | No forced reviews or custom review prompts | The app never asks for a review. |
| 2.5.19 | No hidden, dormant or undocumented features | Every feature is in the listing and the notes. There are no feature flags or remote switches. |
| 2.5.14 | Consent and an indicator when recording user activity | The app records nothing in the background. Sessions are saved only when the user finishes one. |

**Still on you:** check the locked-phone timer on a real iPhone, and confirm the support page's contact email works (guideline 1.5).

## Regulated medical device

**No.**

## App Review information

| Field | Value |
| --- | --- |
| Sign-in required | No |
| Contact name, phone and email | Yours. Apple uses these only to reach you and doesn't show them publicly. |

### Notes

These notes also answer the six questions in Apple's "Guideline 2.1 - Information Needed" request, which new developer accounts get on their first submission. Paste the same text into the App Review **Notes** field (4,000 characters) and, if Apple asks, as your reply in App Store Connect.

```
1. SCREEN RECORDING
A recording on a physical iPhone, from launch, is available on request. No login, no user-generated content shared between users, no in-app purchases.

2. PURPOSE AND AUDIENCE
Mettlebell helps adults who train at home plan workouts with the equipment they own. It is free, with no paywall, ads, account or analytics, and works offline except for exercise videos.

What makes it different: it plans only from the user's own equipment; logs every set and suggests the next step up; builds 4-week programs that repeat so weights climb; runs its own 75-day and 30-day challenges; and has 60+ guided timed sessions, including quiet no-jumping workouts, boxing and plyometric stations, and bootcamps built from the user's cardio machines. Apple Health, a Live Activity, a widget, Siri shortcuts and opt-in reminders are built for this app.

3. TEST INSTRUCTIONS
No login or sample files are needed.
a. Train tab: tap "Choose equipment", tick Dumbbells and Weight bench, go back.
b. Tap "Generate", pick a focus, tap "Start now". Under an exercise, tap "Log a set", change weight and reps with - and +, add sets, then "Finish". Open the exercise again to see its progress chart.
c. Train tab: "Programs and challenges". Start the 4-week program, or open "30-Day Soft Reset" and tap Start. Logged sessions tick off its tasks.
d. Cardio tab: open "No-equipment HIIT", tap "Start session", use skip, then the X and "Save and end".
e. Me tab: BMI calculator, "Sources and safety" (every health source), sound and voice switches, and "Reminders and check-ins" (all off until turned on; turning one on asks for notification permission). "Check in now" opens the check-in screen.
f. Apple Health (optional): on a cardio session tap "Continue" on the Apple Health card, or use Me > Apple Health, and allow Workouts. Start a timed session and lock the phone: the timer and voice continue and the Lock Screen shows a Live Activity. The finished session appears in Health under Workouts.
g. Widget and Siri: add the "Next workout" widget, or say "Start my next workout in Mettlebell".

BACKGROUND MODES AND HEALTHKIT
HealthKit is used only to save finished workouts (type, start and end). The app never reads Health data. During a timed session it runs an HKWorkoutSession (iOS 26+) so the timer keeps running when locked, and the "audio" background mode plays its spoken cues. Both run only during a workout the user started, with Apple Health turned on.

4. EXTERNAL SERVICES
YouTube only, for exercise demonstration videos, embedded with YouTube's player in privacy-enhanced mode. No backend, analytics, crash reporting or ads. Reminders are local notifications. All data stays on the device.

5. REGIONAL DIFFERENCES
None. Users choose US or metric units.

6. REGULATED INDUSTRY AND THIRD-PARTY MATERIAL
Not a medical device; general fitness information for adults. Me > About > "Sources and safety" explains and cites every piece of health guidance: effort levels (CDC talk test), heart rate zones (American Heart Association, with a caveat that 220 minus age is rough), set suggestions and the program (ACSM position stands), weekly activity (CDC, WHO), Tabata (the 1996 study), stretching (AHA), water (CDC) and BMI (WHO, CDC). It is linked from the BMI card, every cardio session, the program and each challenge, and is also on the website. The BMI card says it is not for under-18s, and every screen reminds users to talk to a doctor. Challenges show a "check with a doctor" safety notice before starting, tell users to rest when sick or hurt, and never force a restart after a missed day. Videos are public YouTube videos under YouTube's Terms of Service, each credited with a link to YouTube. Exercise text and challenge rules were written for this app. Fonts: Archivo, SIL Open Font License.

Privacy policy: https://pdavies88.github.io/my-gym-my-way/privacy/
Support: https://pdavies88.github.io/my-gym-my-way/support/
```

### Screen recording for App Review

Apple asks new developer accounts for a recording on a physical iPhone running the latest iOS, starting from launch. This account already has approved apps, so the notes offer it on request. Record it if Apple asks.

Locking the phone stops a screen recording, so these steps never lock it. Notification Center shows the same Live Activity as the Lock Screen.

1. Update the iPhone to the latest iOS. Delete the app, then reinstall the build you submitted from TestFlight, so the first-run equipment prompt appears.
2. Add **Screen Recording** to Control Center (Settings → Control Center) if it isn't there. Swipe down from the top right and tap the record button. The countdown gives you 3 seconds.
3. Record this flow, slowly, in about 3 minutes:
   1. On the Home Screen, tap the app icon.
   2. Train tab: tap **Choose equipment**, tick Dumbbells and Weight bench, and go back.
   3. Tap **4-week program**, pick 3 days and tap **Start this program**, then **Start workout**.
   4. Under the first exercise, tap **Log a set**, set a weight and reps with the − and + buttons, and add two more sets. Do the same for one more exercise, then tap **Finish** and confirm.
   5. Tap an exercise's video button to show the demo, then go back.
   5b. Train tab: tap **Programs and challenges**, open **30-Day Soft Reset**, tap **Start** and show today's tasks.
   6. Cardio tab: open **Quiet morning**, tap **Continue** on the Apple Health card and allow Workouts, then **Start session**. Swipe up to the Home Screen: the countdown shows in the Dynamic Island. Swipe down from the top-left corner to open Notification Center, which shows the same Live Activity as the Lock Screen. Swipe up, open the app again, then tap the X and **Save and end**.
   7. History tab: show the streak calendar, then open a session.
   8. Me tab: enter a height and weight to show the BMI. Turn on **Workout reminder** and allow notifications. Then tap **About → Sources and safety**, scroll, go back and tap **Privacy policy**.
4. Stop recording from the red status indicator. The video is saved to Photos.
5. AirDrop it to your Mac. Attach it to your reply in App Store Connect. If the upload is too large, export a smaller copy with QuickTime (File → Export As → 1080p) and try again.

## Screenshots

The App Store set is in [`screenshots/app-store/`](screenshots/app-store/): eight 6.9-inch shots, 1320 × 2868, from a Release build on the iPhone 18 Pro Max simulator, with sample data from a realistic month of training. Upload them in this order, since the first three show in search results:

1. `01-train.png`: Train tab with the icon hero, the workout in progress and the 4-week program
2. `02-log-sets.png`: logging sets with weights, the start time, last time's numbers and the next-step suggestion
3. `03-progress.png`: an exercise with its demo, form cues and progress chart
4. `04-program.png`: the 4-week program, 8 of 12 workouts done
5. `05-history.png`: History with the streak calendar
6. `06-cardio.png`: Cardio tab with the quiet no-jumping sessions
7. `07-timer.png`: the guided timer during Box and Plyo 9
8. `08-lock-screen.png`: the Live Activity on the Lock Screen

App Store Connect scales the 6.9-inch set down for smaller iPhones. If it asks for a 6.3-inch set anyway, upload [`screenshots/app-store/6.3-inch/`](screenshots/app-store/6.3-inch/) (1206 × 2622).

The shots in `screenshots/` itself are older Expo Go captures for Google Play. They show Expo Go's developer button, so don't upload them to App Store Connect.

**Retaking them:** build a Release version with `npx expo run:ios --configuration Release --device "iPhone 18 Pro Max"`, set the status bar with `xcrun simctl status_bar booted override --time 9:41 --batteryState discharging --batteryLevel 100 --cellularBars 4 --wifiBars 3 --operatorName ""`, and save each screen with `xcrun simctl io booted screenshot <file>.png`.

## Google Play listing

| Field | Value | Limit |
| --- | --- | --- |
| App name | Mettlebell: Home Gym Workouts | 30 |
| Short description | Free home gym workouts built from the equipment you own. No paywall. | 80 |
| Full description | Same as the App Store description above | 4,000 |
| App icon | `store/android/play-icon-512.png` | 512 × 512 |
| Category | Health & Fitness | |
| Data safety | No data collected, no data shared. Review the YouTube note under App Privacy first. | |

The feature graphic, phone screenshots and every Play Console answer are in [android/README.md](android/README.md). `node scripts/generate-play-assets.mjs` regenerates the images.

## Brand assets

`node scripts/generate-brand-assets.mjs` renders `src/components/brand/logo-svg.ts` to every icon and splash image. Run it again after changing the logo. It writes:

- `assets/images/icon.png`: iOS icon, 1024 × 1024, square with no alpha channel
- `assets/images/splash-icon.png`: splash mark without the tile
- `assets/images/favicon.png`: web favicon
- `assets/images/android-icon-foreground.png` and `android-icon-monochrome.png`: Android adaptive icon layers
- `store/android/play-icon-512.png`: Google Play icon
- `docs/logo.png` and `docs/favicon.png`: for the GitHub Pages site

## After approval

- Choose **Manually release this version** on the version page if you want to pick the launch day.
- For each update, bump `version` in `app.json`. EAS increments the build number automatically.
