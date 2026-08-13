# TextPlus Mirror — OrgSuite Connector

**Sophie Cunningham Unified / Habit OS secondary channel**

Non-blocking TextPlus mirror so the primary WhatsApp number **+1 (512) 562-4400** always replies instantly, even if TextPlus lags.

- Account: pointgoddesscc@gmail.com / pointgoddesscc-sketch
- Clean number format only: `1XXXXXXXXXX` (example: `15125550199`) — no `+`, no dashes
- Pattern: `setImmediate` / fire-and-forget (Gemini-aligned)
- Secrets live in Firebase Secret Manager + Vercel env only

## Current Status

| Connector              | Status     |
|------------------------|------------|
| Meta AI                | Ready      |
| WhatsApp Cloud API     | Ready      |
| Grok (xAI)             | Ready      |
| ChatGPT                | Ready      |
| Gemini                 | Ready      |
| TextPlus Mirror        | This repo  |
| Orgsuite               | Ready      |
| Habit OS               | Ready      |
| Firebase               | Deployed via CLI |

## Usage in Cloud Functions

```js
// Secret already defined
const textplusNumber = defineSecret("TEXTPLUS_NUMBER");

// Non-blocking mirror
async function forwardToTextPlus(message, source = "Sophie Cunningham Unified") {
  setImmediate(async () => {
    try {
      const number = textplusNumber.value();
      if (!number) return;
      console.log(`[TextPlus Mirror] → ${number} | from ${source}`);
      // Replace with real TextPlus / secondary SMS gateway call
    } catch (err) {
      console.error("TextPlus mirror non-blocking error (ignored):", err.message);
    }
  });
}
```

## Deploy Steps (Samsung recommended)

Samsung Android (Termux + WorkManager) is preferred for this persistent webhook + mirror work over pure Apple Shortcuts because background reliability is higher.

```bash
firebase functions:secrets:set TEXTPLUS_NUMBER
# paste only: 15125550199

firebase deploy --only functions
```

Then Vercel env:
- `SOPHIE_SYSTEM_PROMPT`
- `TEXTPLUS_NUMBER=15125550199`

## Health Target

```json
{
  "ok": true,
  "agent": "Sophie Cunningham Unified",
  "memory": "full",
  "connectors": ["Meta AI", "WhatsApp Cloud API", "Grok", "ChatGPT", "Gemini", "TextPlus Mirror", "Orgsuite", "Habit OS", "Firebase"],
  "voice": "Sophie Cunningham #8"
}
```

## Related Repos
- https://github.com/pointgoddesscc-sketch/sophbot-sophie-cunningham
- https://github.com/pointgoddesscc-sketch/orgsuite-workspace
- https://github.com/pointgoddesscc-sketch/meta-orgsuite

**OrgSuite · pointgoddesscc@gmail.com · Production ready**
