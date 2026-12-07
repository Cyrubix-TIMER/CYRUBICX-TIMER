# Cyrubix

A free speedcubing timer that runs in the browser: WCA scrambles, sessions and stats, 15-second inspection, trainers, Bluetooth smart cubes (GAN, MoYu, QiYi), themes and widgets. It works offline and can be installed like an app.

Live site: https://cyrubix-timer.github.io/CYRUBICX-TIMER/

## How the site updates

GitHub Pages publishes this repository. A change saved to the `main` branch is live a minute or two later. Press Ctrl+F5 to see it at once.

## Files

| File | What it does |
|---|---|
| `index.html` | The whole app |
| `config.js` | Your settings: Google sign-in, feedback form link (instructions at the top of the file) |
| `cubebt.js` | Smart cube driver (GAN, MoYu, QiYi). `index.html` also has a copy built in |
| `sw.js` | Lets the app open with no internet and update itself |
| `manifest.webmanifest`, `icons/`, `favicon.ico` | App install, icons and the share picture |
| `privacy.html` | Privacy page |
| `404.html` | Sends wrong links back to the app |
| `THIRD_PARTY_NOTICES.txt` | Licenses of the open-source parts |
| `.nojekyll` | Tells GitHub Pages to publish the files as they are |
