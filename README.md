# Git URL Cleaner

Browser extension for **Safari** and **Chrome** that turns git remote URLs into browsable web links.

```
git@gitlab.jsc.fz-juelich.de:strube1/2026-11-18-sc-bof-talk.git
gitlab.jsc.fz-juelich.de:strube1/2026-11-18-sc-bof-talk.git
          ↓
https://gitlab.jsc.fz-juelich.de/strube1/2026-11-18-sc-bof-talk
```

Also handles `ssh://git@host:port/…`, `git://…`, `https://…/repo.git`, a pasted `git clone …` command, and a `git remote -v` line (`origin  git@host:group/repo.git (fetch)`).

## Usage

- **Toolbar popup** – click the icon, paste a URL (pre-filled from the clipboard when it looks like a git URL), press Enter to open or *Copy*.
- **Context menu** – select a git URL on any page → right-click → *Open git URL in browser*.
- **Address bar (Chrome only)** – type `git`, space, then the URL.

Try it without installing: https://surak.github.io/git-url-cleaner/

## Install

### Chrome / Edge / Brave
1. Open `chrome://extensions`, enable **Developer mode**.
2. **Load unpacked** → select the `extension/` folder.

### Safari (macOS)
1. Open `safari/Git URL Cleaner/Git URL Cleaner.xcodeproj` in Xcode and run the *Git URL Cleaner* scheme (set your signing team, or sign to run locally).
2. In Safari: *Settings → Advanced → Show features for web developers*, then *Develop → Allow Unsigned Extensions* (needed for local builds).
3. Enable *Git URL Cleaner* in *Safari → Settings → Extensions*.

The Xcode project references the shared files in `extension/` directly, so both browsers use the same code.

## Development

```sh
node tests/giturl.test.js
```

The conversion logic is in [`extension/giturl.js`](extension/giturl.js). `docs/` is the GitHub Pages site (it holds a copy of `giturl.js`).

## License

MIT
