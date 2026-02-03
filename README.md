# Career Prep AI Platform

An AI-powered career preparation platform for students and early professionals. Built with Next.js 14, TypeScript, and Vanilla CSS.

## Features

-   **AI Resume Analysis**: Upload a resume (PDF/DOCX) to get instant feedback on role match and skill gaps (Mocked for MVP).
-   **Skill Roadmap**: Interactive checklist to track learning progress with XP gamification.
-   **Mock Interview**: AI Chatbot interface simulating technical and behavioral interviews.
-   **Dashboard**: Central hub for tracking career readiness metrics.

## Tech Stack

-   **Framework**: Next.js 14 (App Router)
-   **Language**: TypeScript
-   **Styling**: Vanilla CSS Modules (Variables & Theming)
-   **State**: React Hooks & Context
-   **Storage**: Local Storage (MVP Persistence)

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

## Deployment

### Option 1: Vercel (Recommended)

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

1.  Push your code to a Git repository (GitHub, GitLab, Bitbucket).
2.  Import your project into Vercel.
3.  Vercel will detect Next.js and deploy automatically.

### Option 2: Manual Deployment (Node.js Server)

To deploy manually on any server (VPS, EC2, DigitalOcean, etc.):

1.  **Build the application**:
    ```bash
    npm run build
    ```

2.  **Start the production server**:
    ```bash
    npm start
    ```

The app will run on port 3000 by default. You can use a process manager like PM2 to keep it running.

### Option 3: Docker

(Optional) Create a Dockerfile based on the [official Next.js Docker example](https://github.com/vercel/next.js/tree/canary/examples/with-docker).

## Environment Variables

For the MVP, this project uses mock data and does not require complex environment variables. However, for a production AI integration:

-   `OPENAI_API_KEY`: Required for real Resume Analysis and Chat features.
