<p align="center">
  <img src="assets/banner.svg?v=2" alt="Toffee — a sleek music player for Android" width="100%">
</p>

<div align="center">

# Toffee

**A sleek, modern, open-source music player for Android.**

All your music, one warm little app. No ads, no trackers, no account needed.

<br/>

<a href="https://github.com/lakshyarj02/Toffee/releases">
  <img src="https://img.shields.io/github/downloads/lakshyarj02/Toffee/total?style=for-the-badge&logo=android&logoColor=white&labelColor=1e1e2e&color=a2723f" alt="Downloads">
</a>
<a href="https://github.com/lakshyarj02/Toffee/stargazers">
  <img src="https://img.shields.io/github/stars/lakshyarj02/Toffee?style=for-the-badge&labelColor=1e1e2e&color=d9a066" alt="Stars">
</a>
<a href="https://github.com/lakshyarj02/Toffee/network/members">
  <img src="https://img.shields.io/github/forks/lakshyarj02/Toffee?style=for-the-badge&labelColor=1e1e2e&color=89b4fa" alt="Forks">
</a>
<a href="https://github.com/lakshyarj02/Toffee/releases/latest">
  <img src="https://img.shields.io/github/v/release/lakshyarj02/Toffee?style=for-the-badge&labelColor=1e1e2e&color=cba6f7" alt="Latest release">
</a>
<a href="#license">
  <img src="https://img.shields.io/badge/License-GPL--3.0-1e1e2e?style=for-the-badge&labelColor=1e1e2e&color=94e2d5" alt="License">
</a>
<a href="https://github.com/lakshyarj02/Toffee/releases">
  <img src="https://img.shields.io/badge/Android-7.0%2B-1e1e2e?style=for-the-badge&logo=android&logoColor=94e2d5&labelColor=1e1e2e&color=313244" alt="Android 7.0+">
</a>

</div>

---

> [!WARNING]
> Toffee is still in **beta** — expect a rough edge or two. If something breaks, open an issue and it will get fixed faster.

**What is Toffee?** A music player that actually feels nice to use. It plays from several public music sources, keeps your library on your own phone, and stays out of your way. Open the app, pick a song, press play. That is the whole setup. No sign-up, no ads, no "create an account to continue".

It is built with Kotlin and Jetpack Compose, so it is smooth, themeable and looks good on everything from a small phone to a tablet.

<sub>Started life as a fork of <a href="https://github.com/realidkroo/mochy-music">Mochy Music</a> by realidkroo — thank you for the base.</sub>

---

## Why Toffee?

- **It is yours.** Likes, playlists, history and downloads live on your device, not on someone's server.
- **It is quiet.** No ads, no analytics, no trackers, no selling your listening habits.
- **It is flexible.** Stream from public catalogs, plug in your own Navidrome server, or just play the MP3s already on your phone.
- **It is open.** GPL-3.0. Read the code, change it, build it, share it.

---

## A little look inside

<table>
  <tr>
    <td align="center"><img src="assets/screenshots/home.jpg" width="210" alt="Toffee home screen"><br/><sub><b>Home</b></sub></td>
    <td align="center"><img src="assets/screenshots/player.jpg" width="210" alt="Toffee now playing screen"><br/><sub><b>Now Playing</b></sub></td>
    <td align="center"><img src="assets/screenshots/artist.jpg" width="210" alt="Toffee artist page"><br/><sub><b>Artists</b></sub></td>
  </tr>
  <tr>
    <td align="center"><img src="assets/screenshots/search.jpg" width="210" alt="Toffee search screen"><br/><sub><b>Search &amp; moods</b></sub></td>
    <td align="center"><img src="assets/screenshots/profile.jpg" width="210" alt="Toffee profile screen"><br/><sub><b>Profile &amp; stats</b></sub></td>
    <td align="center"></td>
  </tr>
</table>

---

## Features

| | |
| --- | --- |
| **Multiple sources** | YouTube Music, JioSaavn, Apple Music, Spotify playlist import, Navidrome and Monochrome FLAC modules, plus your on-device library. |
| **Real playback** | Media3 ExoPlayer with a background media session, lock-screen and Bluetooth controls, queue management, repeat, shuffle and playback speed. |
| **Offline downloads** | Save tracks for offline listening. Downloads and stream cache share one disk cache, so saved songs start instantly. |
| **Synced lyrics** | Multiple lyric providers, full-screen lyrics, search, edit and swipe-to-change-song. |
| **Audio Lab** | Multi-band equalizer, AutoEQ presets, bass and spatial stage controls, live visualizer. |
| **Sleep timer** | Quick presets, custom hours/minutes/seconds, pause and resume, or stop at the end of the current song. |
| **Discord presence** | Optional rich presence through your own Discord account. |
| **Scrobbling** | Last.fm and Libre.fm support, with your own API keys. |
| **Music recognition** | Built-in Shazam-style recognition for the song playing around you. |
| **Android Auto & widgets** | Car screen support, home-screen music widgets and a floating player. |
| **Import & backup** | Import playlists from other services, back up and restore your library. |
| **Make it yours** | Themes, blur and glass effects, custom layouts and a module system for skins and extra sources. |
| **Video & sharing** | Play music videos, share songs as cards, and link your phone, TV or another device for remote control. |

> Some sources and modules are optional and can change or disappear when the provider changes its API. Toffee never hosts music itself.

---

## Music sources

| Source | What it gives you |
| --- | --- |
| **YouTube Music** | Search, streaming, albums, artists, playlists, videos |
| **JioSaavn** | Extra catalog and regional tracks (module) |
| **Apple Music** | Metadata and playlist support (module) |
| **Spotify** | Playlist import (module) |
| **Navidrome** | Your own self-hosted music server (module) |
| **Monochrome** | FLAC and high-quality streams (module) |
| **On-device** | MP3, FLAC, WAV, M4A, AAC and more through MediaStore |

Optional modules can be added from **Settings → Modules**. Every module is a link, so you always know where it came from.

---

## Install

1. Open the [latest release](https://github.com/lakshyarj02/Toffee/releases/latest).
2. Download **`Toffee.apk`**.
3. Open the file. Android will ask permission to install from your browser or file manager — allow it, then you can turn it off again.
4. Open Toffee. No account, no onboarding maze, just press play.

Updating is the same: install the new APK over the old one and your library stays. Toffee also tells you inside the app when a new version is out.

> [!TIP]
> Only download Toffee from this repository's **Releases** page or its **Actions** artifacts. A random Telegram or MediaFire APK can be modified, and then your accounts are not safe.

> [!NOTE]
> Toffee supports **Android 7.0 and newer** (`minSdk 24`). The release APK is universal, so it works on arm64, armv7, x86 and x86_64 devices.

---

## Build it yourself

You only need this if you want to change the code. If you just want to listen, use the install steps above.

The source is shipped in this repository as **`Toffee.zip`**, and the CI workflow unpacks it before building.

### What you need

- A Linux, macOS or Windows machine
- **JDK 21**
- **Android SDK Platform 37** and **NDK `27.0.12077973`** (Android Studio can install both)
- Around 10 GB of free disk space — the first build downloads a lot
- A phone with USB debugging on, or an emulator (optional)

### Steps

```bash
git clone https://github.com/lakshyarj02/Toffee.git
cd Toffee
unzip -q Toffee.zip
chmod +x gradlew
```

Build the same universal FOSS release the CI produces:

```bash
./gradlew :app:assembleUniversalFossRelease
```

The APK lands here:

```text
app/build/outputs/apk/universalFoss/release/*.apk
```

Install it by hand:

```bash
adb install -r app/build/outputs/apk/universalFoss/release/*.apk
```

Or use the helper script inside the extracted project:

```bash
./build.sh --debug -i      # fast debug build, install on your phone
./build.sh --release -cc   # release build for arm64 + universal
./build.sh -fd --release   # F-Droid flavour, no self-update permission
./build.sh --help          # every option
```

> [!TIP]
> Use a **debug** build while you experiment — it builds much faster. A debug build installs next to the real app, so it will not touch your normal install.

### Optional keys

Toffee builds fine without these; only the matching feature turns off. Put them in `local.properties` (never commit it):

```properties
LASTFM_API_KEY=...
LASTFM_SECRET=...
DISCORD_CLIENT_ID=...
MODULE_STORE_KEY=...
```

Release signing reads these too:

```properties
STORE_PASSWORD=...
KEY_ALIAS=toffee
KEY_PASSWORD=...
```

and expects the keystore at `app/keystore/release.keystore`. Without it, release builds fall back to the debug key.

### Check your change

```bash
./gradlew :app:compileUniversalFossDebugKotlin   # compiles?
./gradlew testDebugUnitTest                       # unit tests
```

### If the build fails

- **Wrong Java** — make sure Gradle uses JDK 21.
- **Weird unresolved references** — delete the `build/` folders and `.gradle/`, then build again.
- **Missing SDK or NDK** — install Platform 37 and NDK `27.0.12077973`.
- Still stuck? Open an [issue](https://github.com/lakshyarj02/Toffee/issues) with the full error text.

---

## GitHub Actions

`.github/workflows/android-build.yml` builds Toffee automatically:

- runs on every push to `main` / `master`, on `v*` tags, and manually from the **Actions** tab;
- unpacks `Toffee.zip`, sets up JDK 21 and Gradle;
- signs with your release keystore if the secrets exist, otherwise falls back to a debug key;
- uploads the **Toffee-APK** artifact and publishes a GitHub Release tagged `v<version>`.

Add these repository secrets for a properly signed build:

| Secret | What it is |
| --- | --- |
| `TOFFEE_KEYSTORE_BASE64` | Base64 of your `release.keystore` |
| `TOFFEE_KEYSTORE_PASSWORD` | Keystore and key password (alias `toffee`) |

Without them the workflow still succeeds, but the APK is debug-signed.

---

## FAQ

**Q: Is Toffee really free?**
A: Yes. GPL-3.0, no ads, no paid tier, no "pro" unlock.

**Q: Do I need an account?**
A: No. Everything works as a guest. Signing in is only for optional extras like Discord presence or syncing with a service you already use.

**Q: Where does the music come from?**
A: From public third-party APIs and from files on your own phone. Toffee does not host or store music.

**Q: Can I download songs?**
A: Yes, tracks that expose a downloadable stream can be saved for offline listening. Only download what you are allowed to download where you live.

**Q: The app feels laggy on my phone.**
A: Turn blur and heavy animations down in the appearance settings. Older devices will thank you.

**Q: A source stopped working.**
A: Public APIs change all the time. Update Toffee first; if it is still broken, open an issue with the source name.

**Q: Can I help?**
A: Please do — see [Contributing](#contributing).

**Q: Why the name Toffee?**
A: Because music should feel warm, sweet and a little addictive.

---

## Contributing

Fixes, translations and new ideas are welcome.

1. Fork the repo and create a short branch.
2. Keep one fix or feature per pull request.
3. Match the code around you, and guard newer Android APIs with `SDK_INT` (Toffee supports Android 7+).
4. Do not trade a feature or animation for speed without a good reason.
5. Test on a device, then open the pull request with before/after screenshots for UI changes.

> [!NOTE]
> AI-written code is fine. Blind AI slop is not. Read it, run it and understand it before you send it.

Found a bug? Open an [issue](https://github.com/lakshyarj02/Toffee/issues) with your Toffee version, Android version, device model, and what happened. A screenshot and `adb logcat` output help a lot.

---

## Disclaimer

Toffee is an independent, unofficial project made for personal and educational use. It comes as is, without warranty of any kind.

- Toffee is free and open source. It is not sold and has no ads or paid features.
- Please support the artists you love by subscribing to a legal streaming service and buying their music.
- Toffee is **not affiliated with, endorsed by, or sponsored by** YouTube, Google, Spotify, Apple, JioSaavn, Last.fm, Discord or any other service it can connect to. All names and brands belong to their owners.
- Toffee does not host, store or distribute any music. Everything is fetched from third-party services when you ask for it, and those services can change or stop working at any time.
- You are responsible for how you use the app, including the terms of service of the accounts you connect and the copyright laws where you live.
- Never share your login credentials or tokens with anyone. Toffee keeps them on your device.

---

## Credits

Toffee stands on the shoulders of some genuinely great open-source work:

- **Mochy Music** by [realidkroo](https://github.com/realidkroo) — the base this project was forked from, under GPL-3.0.
- **ViviMusic**, **Metrolist**, **SimpMusic**, **RiMusic / InnerTube** and **Monochrome Music** — earlier base apps, frameworks, lyrics and streaming work.
- **LRCLIB**, **LyricsPlus**, **Better Lyrics** and **lrc.red** — free lyric providers.
- **AutoEQ** — equalizer preset data.
- And everyone who filed an issue, sent a fix or translated a string. Thank you.

---

## License

Toffee is licensed under the **GNU General Public License v3.0**. The full text ships as `LICENSE` inside `Toffee.zip`.

You may fork it, change it and share it. If you distribute a modified version, keep the source open and keep the credit.

---

<div align="center">

**If Toffee made your day a little nicer, drop a ⭐ on the repo. It genuinely helps.**

</div>
