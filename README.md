# Nova AI

Small Expo/React Native project that uses the OpenAI API.

**Prerequisites**
- Node.js (LTS)
- npm or yarn
- Expo CLI (optional, if using Expo)

**Setup**
1. Create a `.env` file in the project root with your OpenAI key:

```
OPENAI_API_KEY=sk-<your-key-here>
```

2. Verify `.gitignore` contains `.env` (this repository already includes it).

3. Install dependencies:

```bash
npm install
# or
# yarn install
```

**Run**
- Start the app (Expo):

```bash
npm start
# or
# expo start
```

**Security**
- Never commit your real `.env` file. Add `.env` to `.gitignore` (already done).
- Consider adding a `.env.example` without secrets to show required vars.

**Next steps**
- Create a `.env.example` and/or rotate the API key if it was committed to history.

