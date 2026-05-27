# Morgan Portfolio V1 Project Status

Last updated: 2026-05-10

## Project Identity

- Project name: morgan-portfolio-v1
- Project type: 正式个人作品集主站 / Public Portfolio Website
- Deployment platform: Vercel
- Production URL: https://morgan-portfolio-v1.vercel.app
- GitHub repository: https://github.com/morgan1997kane-cell/morgan-portfolio-v1.git

## Local Development

- Local start command: npm run dev
- Local development URL: http://localhost:3010
- Fixed local port: 3010
- Dev script: `next dev -p 3010`

## Project Boundary

This project is the official Morgan Portfolio website. It is responsible for:

- Home page
- Works page
- Project detail pages
- About page
- Contact page
- Vercel deployment

This project does not include Asset Organizer features. Do not add Asset Organizer, 素材管理, 拖拽编排, JSON 编辑器, asset management, drag-and-drop layout editing, JSON editing, material management, file organizing, or Asset Organizer tooling here.

Asset Organizer is maintained as a separate project:

- Independent project name: morgan-asset-organizer

## Deployment Check

- Vercel project name: morgan-portfolio-v1
- Vercel production URL check: HTTP 200 OK on 2026-05-02

## Version Tracking Rule

- Current public baseline: v0.4.1
- Version source: src/lib/site-version.ts
- Every visible layout/content/style update must update SITE_VERSION before build/commit/deploy.
- The version label is used to confirm which deployed visual state the user is reviewing.
- v0.2.0 meaning: Interview Visual Sprint Pass.
- v0.2.1 meaning: Featured Works Interview Panel.
- v0.3.0 meaning: Homepage Radical Visual Rebuild.
- v0.3.1 meaning: Chinese Editorial Layout Refinement.
- v0.3.2 meaning: Readability and Thumbnail Interaction Fix.
- v0.3.4 meaning: Critical Header and Chinese Title Layout Fix.
- v0.3.5 meaning: Lower Homepage Narrative Pass.
- v0.4.0 meaning: Portfolio Asset Intake and Visual Fix Pass.
- v0.4.1 meaning: Hover Feedback, Lightbox and Copy Reduction Fix.

## Required Completion Workflow

After any change in this project, the assistant must run the required checks and return a clear status report before ending the conversation.

This project is Morgan Portfolio, the formal portfolio main site. It is not Asset Organizer. Do not add Asset Organizer features, asset management, drag-and-drop layout editing, JSON editing, or related tooling to this project.

### 1. Local Runtime Status

Always report:

- Start command:
- Local URL:
- Current fixed port:

### 2. Code Check Status

Always report:

- Whether `npm run build` was executed:
- Whether the build passed:
- If the build failed, explain the error location and the next fix plan:

### 3. Git Status

Always report:

- Whether `git add` was run:
- Whether `git commit` was run:
- Commit message:
- Whether changes were pushed to GitHub:
- Current branch:

### 4. Vercel Deployment Status

Always report:

- Whether Vercel automatic deployment was triggered:
- If on the `main` branch, provide the Production URL:
- If on another branch or a preview deployment, provide the Preview URL:
- If the latest Vercel link cannot be read, say so clearly and tell the user where to check it:

### 5. Update Summary

Always report:

- Pages changed:
- Files changed:
- Visual or content impact:
- Whether the Portfolio / Asset Organizer project boundary was affected:

### 6. Final Response Format

Every completed update must end with this exact format:

```text
【Morgan Portfolio 更新完成】

- 本地地址：
- 线上地址：
- GitHub 分支：
- Commit：
- Build 状态：
- Vercel 状态：
- 本次修改内容：
- 下一步建议：
```

The final response must include the latest clickable access links whenever available, so the site can be opened directly for inspection.
