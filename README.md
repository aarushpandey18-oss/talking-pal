# Talking Pal — Vercel-ready starter

This project preserves the exported Claude Artifact UI and replaces Claude-only artifact calls with a Vercel API endpoint.

## Deploy
1. Upload the **whole `talking-pal-vercel` folder** to a GitHub repository (Vercel's reliable deployment path is Git import), or use Vercel CLI to deploy the folder.
2. In Vercel, import the repository as a new project. Framework preset: Other; root directory: project root.
3. In Project Settings → Environment Variables, add `OPENAI_API_KEY` with your provider API key. Keep this secret; never put it in `index.html`.
4. Optionally add `OPENAI_MODEL` (default `gpt-4o-mini`).
5. Redeploy after adding environment variables.
6. Visit the deployment URL and test chat.

## Notes
- The AI API is billed separately from a ChatGPT/Claude subscription; check pricing and get a parent/guardian's permission before enabling paid API usage.
- Chat history and custom instructions are stored in the current browser's localStorage, not synced across devices or accounts.
- Photo prompts are sent to a vision-capable OpenAI chat model.
- Web search, account sync, and Claude artifact database features are not replicated in this starter.
- Vercel Hobby is for personal/non-commercial use and has platform limits.
