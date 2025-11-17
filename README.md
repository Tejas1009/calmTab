# CalmTab


Simple Chrome new-tab extension built with React + TypeScript + Vite.


## Setup


1. Install:


```bash
npm install
```


2. Create a file `.env` in the project root and add your OpenWeatherMap API key:


```
VITE_WEATHER_API_KEY=your_key_here
```


Note: Without a key, weather will show as unavailable. The extension falls back to IP geolocation if the browser denies geolocation.


3. Run in dev mode (Vite dev server) to iterate locally:


```bash
npm run dev
```


To test as a Chrome extension during development:
- Run `npm run build` to produce a `dist/` folder.
- Open `chrome://extensions/`, enable Developer mode, click "Load unpacked" and select the `dist/` folder.
- Chrome will use `index.html` as the new tab override.


## Next steps and ideas
- Add a small settings panel (theme, units, weather provider, enable/disable images).
- Persist user favorites for mantras and quotes using `chrome.storage.local`.
- Add animations and focus timer.
- Replace `backgrounds.json` with a curated remote endpoint and cache it.


*/