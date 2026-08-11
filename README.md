# AtishayOS — GenAI Engineer Portfolio

An interactive **desktop operating system portfolio** for **Atishay Jain** (GenAI / LLM Engineer at Nagarro), built with Next.js 14, TypeScript, Tailwind CSS, Framer Motion, and a custom window manager. Includes a streaming AI Assistant app powered by Claude via the Anthropic API.

![AtishayOS Portfolio](https://raw.githubusercontent.com/atishayj281/atishay-os/main/public/preview.png)

---

## 🌟 Key Features

- 🖥️ **Custom Desktop OS Shell**: Boot loader sequence, desktop wallpaper presets, desktop app grid, taskbar dock, start menu, top bar, and right-click context menu.
- 🪟 **Lightweight Custom Window Manager**: Draggable title bars, resizable border handles, z-index focus stacking, minimize, maximize, and close with Framer Motion spring physics.
- 🤖 **Ask Atishay (AI Terminal Assistant)**: Streaming token-by-token RAG chatbot grounded strictly in Atishay's resume content via `/api/assistant`.
- 📱 **Mobile First Fallback**: Serves a touch-friendly smartphone app launcher view on screens `< 768px` instead of crowded desktop windows.
- 💼 **App Suite**:
  - **About Me.app**: Summary, core competencies, location, and bio.
  - **Experience.app**: Timeline of Nagarro roles (Engineer, Associate Software Engineer, Trainee).
  - **Projects.app**: Aegis Pipeline Studio, Room Design Generator, and SuperGinger.
  - **Skills & System Specs.app**: Categorized dashboard of languages, LLMs, ML/DL frameworks, databases, cloud & devops.
  - **Achievements.app**: Honors, awards (2nd place AI Battleground), and education.
  - **Contact.app**: Mailto message generator, GitHub, and LinkedIn links.
  - **Resume.pdf**: Structured document viewer and PDF download request.

---

## 🚀 Tech Stack

- **Framework**: Next.js 14+ (App Router), TypeScript (Strict Mode)
- **Styling**: Tailwind CSS + Custom Design System (Glassmorphism, Retro-Futurist Glows)
- **State Management**: Zustand
- **Animations**: Framer Motion
- **AI Backend**: `@anthropic-ai/sdk` (Claude 3.5 Sonnet) with grounded resume fallback

---

## 🔑 Environment Variables

To activate live streaming responses with Claude, set the following environment variable:

```env
ANTHROPIC_API_KEY=your_anthropic_api_key_here
```

*(If `ANTHROPIC_API_KEY` is not set, AtishayOS automatically runs a smart, grounded fallback stream so the AI Assistant functions out of the box during preview.)*

---

## 🛠️ Local Development

1. Clone the repository and install dependencies:
   ```bash
   git clone https://github.com/atishayj281/atishay-os.git
   cd atishay-os
   npm install
   ```

2. Run the development server:
   ```bash
   npm run dev
   ```

3. Open [http://localhost:3000](http://localhost:3000) in your browser.

---

## 📦 Deployment on Vercel

1. Push your code to GitHub.
2. Import the project into [Vercel](https://vercel.com).
3. Add `ANTHROPIC_API_KEY` under Project Settings -> Environment Variables.
4. Deploy!
