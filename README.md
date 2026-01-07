# DecideForMe ⚡️

DecideForMe reduces decision fatigue by turning unstructured instructions into an actionable plan that highlights urgency, sequencing, and uncertainty. It transforms messy emails, vague assignment briefs, and rapid-fire messages into a crystal-clear roadmap, removing the "thinking" stage so you can jump straight into execution.

## 🚀 Setup Instructions

1. **Clone the repository** (if you're using this as a template).
2. **Install dependencies**:
   ```bash
   npm install
   ```
3. **Set up environment variables**:
   Create a `.env.local` file in the root directory and add your Gemini API Key:
   ```env
   GEMINI_API_KEY=your_api_key_here
   ```
4. **Run the development server**:
   ```bash
   npm run dev
   ```
5. Open [http://localhost:3000](http://localhost:3000) in your browser.

## 🧠 How the AI Makes Decisions

DecideForMe uses reaching **Gemini 1.5 Flash** with a specialized System Prompt that enforces a "Senior Project Manager" persona. The decision logic follows these strict rules:

- **Intent Classification**: Every input is classified into one of four categories: `email`, `assignment`, `instruction`, or `message`.
- **Urgency Filtering**: Tasks are sorted into **Do Now** (deadlines or blockers) vs. **Do Next** (important but non-urgent).
- **Ambiguity Detection**: Instead of guessing, the AI surfaces uncertainty in the **Needs Clarification** section, highlighting risks or missing data.
- **Conciseness**: It prioritizes high-impact tasks and avoids repeating the input verbatim.

## 📖 Example

### Input

> "Hey team, we need to finalize the quarterly report by Friday. Can someone look at the budget numbers? Also, we should probably schedule a sync for next week to discuss Q3, but let's wait until we have the final PDF from Marketing. I'm not sure if Sarah already sent that over though."

### Output (Simplified)

- **Do Now**:
  - Task: Finalize quarterly report.
  - Reason: Explicit deadline of Friday.
- **Do Next**:
  - Task: Schedule Q3 sync.
  - Reason: Depends on Marketing PDF.
- **Needs Clarification**:
  - Question: Has Sarah sent the final Marketing PDF?
  - Why it matters: The Q3 sync scheduling depends on this document.

## ⚠️ Limitations

- **Stateless**: The app does not save history. Every session is fresh.
- **No Auth**: Designed for team-wide internal hackathon tool use.
- **Single Turn**: No chat or follow-up questions; one input, one plan.
- **LLM Dependent**: Decisions are as good as the underlying model's interpretation.
