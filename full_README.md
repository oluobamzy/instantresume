# ✨ AI Resume & LinkedIn Bio Writer

Built in 48 hours by a solo founder using React and Node.js.

This AI-powered web tool helps users generate professional, keyword-optimized LinkedIn summaries, resume bullets, and cover letters using LLMs (Claude/OpenAI). It’s aimed at job seekers, freelancers, and career changers who want quick, polished results with minimal effort.

---

## 🧠 Why This Space Makes Sense

### Validated Demand

- Tools like **FlowCV, Rezi, Jasper, Resume.io, AIApply, Careerflow** have millions of users and proven monetization models.
- **LinkedIn Premium** offers basic AI rewrites, but standalone tools are still in high demand.
- Writing resumes is a "painkiller" problem — users pay for speed and quality.

### Trends

- The job market is tight; professionals want an edge.
- ATS (Applicant Tracking System) optimization is now table stakes.
- People value simplicity: paste → generate → done.

---

## ✅ MVP Features (Buildable in 2 Days)

### React Frontend

- 🧾 **Form**: Input resume/CV text or summary
- 🎯 **Tone** dropdown: Professional, Friendly, Punchy
- 🛠️ **Industry** (optional): Tech, Marketing, Finance, etc.
- 📋 **Output Display**: AI-generated summary + resume bullets
- 📤 **Actions**: Copy to clipboard, download as `.txt` or `.pdf`
- 💳 **Payment modal**: Stripe integration for upgrades

### Node.js Backend (Express)

- 🧠 `/generate` endpoint:
  - Receives form input
  - Constructs prompt
  - Sends to Claude/OpenAI
  - Returns result
- 🔐 Usage tracking (session-based or IP-limited)
- 💰 Stripe API for payment tiers
- 🧾 Optional: `/download-pdf` endpoint using `pdfkit` or similar

---

## 🧭 How to Guide Claude AI (Or Other Copilot)

> Use this instruction block to collaborate with Claude (or GPT) to build and iterate on the product.

### Prompt Template:

```
You are a resume and LinkedIn bio writing assistant. Based on the input below, generate:
1. A compelling LinkedIn summary (first person, professional tone)
2. 3–5 resume bullet points (past-tense, strong action verbs)
Tone: [professional | friendly | punchy]
Industry: [optional user input]

Input:
[USER'S TEXT]
```

### Claude Tasks:

- Refine prompt templates for each use case: bio, cover letter, headline
- Respond with structured JSON or plain text (whichever is easier for parsing)
- Provide variation options on regenerate

---

## 🛠 Stack & Setup

| Layer       | Tech Stack         | Notes                         |
|-------------|--------------------|-------------------------------|
| Frontend    | React + Tailwind   | SPA hosted on Vercel or Netlify |
| Backend     | Node.js + Express  | Deployed to Render/Railway    |
| AI Provider | Claude / OpenAI    | Flexible, prompt-based         |
| Billing     | Stripe             | Supports subscriptions or one-off unlocks |
| Output      | HTML, Text, PDF    | Download and export options   |

---

## 🧩 Differentiators & Expansion Potential

- Focused niches: tech resumes, career changers, consultants
- Voice-style narratives (not just bullet points)
- Chrome extension for instant LinkedIn rewrite
- ATS keyword scoring (instant feedback)
- Email-in service (users email CV → get output back)

---

## 💸 Monetization Model

| Feature                 | Free Tier     | Paid Tier         |
|-------------------------|---------------|-------------------|
| Bio & Resume Generator  | ✅ 3 uses     | ✅ Unlimited       |
| Download as PDF/Word    | ❌            | ✅                |
| Tone/Style Switching    | ✅            | ✅                |
| Industry Templates      | ❌            | ✅                |
| ATS Score & Feedback    | ❌            | ✅ (future scope) |

Payments handled via Stripe:
- One-time purchase (e.g. $5 for 10 credits)
- Monthly pro plan (optional)

---

## 🧪 Sample User Flow

1. **User lands** on homepage
2. **Fills out** resume/CV text or summary
3. **Selects tone and industry**
4. **Clicks Generate**
5. AI responds with:
   - ✅ LinkedIn bio
   - ✅ Resume bullets
   - ✅ Optional: Headline, Cover letter
6. User can:
   - Copy
   - Regenerate
   - Pay to unlock more or download
7. Optional: Create account or just use session-local credits

---

## 📦 Run Locally

### 1. Clone the Repo

```bash
git clone https://github.com/yourusername/ai-resume-writer
cd ai-resume-writer
```

### 2. Install Frontend

```bash
cd client
npm install
npm run dev
```

### 3. Install Backend

```bash
cd server
npm install
npm run dev
```

### 4. Environment Variables (`server/.env`)

```
AI_API_KEY=your_openai_or_claude_key
STRIPE_SECRET_KEY=your_stripe_key
```

### 5. Build for Production

Use `Vercel` or `Netlify` for frontend, and `Render`/`Railway` for backend.

---

## 🔒 Security & Rate Limiting

- Limit to 3 free generations per IP/session
- Use Stripe Webhooks to validate paid access
- Use `helmet`, `cors`, and `dotenv` in Node.js
- No need for auth system in MVP — optional for future

---

## 🧑‍💻 Example Claude Prompt (Dev Mode)

```json
{
  "role": "system",
  "content": "You are an expert career assistant generating optimized LinkedIn bios and resume bullets..."
}
```

```json
{
  "role": "user",
  "content": "I’ve worked in digital marketing for 5 years, managed SEO and PPC campaigns, and helped startups grow traffic..."
}
```

---

## 🚀 Future Features (Post-MVP)

- User accounts with saved history
- Dark mode & mobile PWA
- Chrome Extension
- “Email your CV” workflow
- Translation support (EN → FR/DE/ES)
- Employer-specific rewriting (custom tone for Google, Meta, etc.)

---

## 📈 Validation Benchmarks

| Tool         | Features                          | Monetization        |
|--------------|-----------------------------------|----------------------|
| Jasper       | LinkedIn templates, rewrite       | Subscription         |
| FlowCV       | PDF resumes + export              | Pay-per-download     |
| AIApply      | Resume generator + ATS scoring    | Usage credits        |
| ParagraphAI  | Bio writing from Chrome           | Freemium             |
| Resume.io    | Templates + exports               | Monthly plans        |

---

## 🙌 Credits & License

Created by a solo builder experimenting with fast AI tooling, UX simplicity, and validated SaaS ideas.

MIT License – free to remix and use.

---

## 📮 Contact

If you use or fork this project, share your version with me on [Twitter](https://twitter.com/) or [LinkedIn](https://linkedin.com/). Happy to collaborate or cross-promote!

---