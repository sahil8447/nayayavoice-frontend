# NyayaVoice · Voice debate client

**React 19 / Vite / React Router / Web Speech API**

Law students can rehearse a spoken argument, hear a reply and revisit earlier exchanges. The browser converts speech into text and speaks the response. A separate Java service generates the opposing argument.

```mermaid
flowchart LR
  Mic[Microphone] --> Speech[Speech recognition]
  Speech --> React[Courtroom]
  React --> API[POST /debate]
  API --> React
  React --> Voice[Speech synthesis]
  React --> History[Local session storage]
```

## Start a practice session

1. Use Node.js 22.13+ in the 22.x line or Node.js 24, npm and a browser supporting speech recognition and synthesis.
2. Start the NyayaVoice Spring Boot API locally on port 8080 following its security and setup notes. The URL in [App.jsx](src/App.jsx) points to the machine running the browser.
3. From this directory run the following commands.

```bash
npm ci
npm run dev -- --port 5173 --strictPort
```

Open the localhost address on port 5173, allow microphone access and try a fictional argument. Check the transcript, spoken reply and source. Review saved sessions under `/sessions`. Use `npm run lint` and `npm run build` before submitting changes.

## Integration details

The client posts `userId`, `side` and `opponentArgument` as JSON to `http://localhost:8080/debate`. It reads `argument` and `source` from the reply. Keep port 5173 because the development API allows that origin. A deployed frontend alone cannot provide the local service.

Browser speech recognition may involve a remote service. Session history is kept in localStorage and can survive a refresh. Use fictional material, avoid confidential case details and clear site data on shared computers.

## Next improvements

Make the API origin configurable, offer typed input when speech recognition is unavailable and test permission denial, network failures and interrupted playback.
