# AI Resume Analyzer — TODO

## 1. Establish the premium responsive application shell
- Create a dark professional interface using the requested navy, purple, blue, mint, amber, and danger palette.
- Provide Dashboard, Analyze Resume, Job Matcher, Resume Builder, Analysis History, Career Insights, and Settings navigation.
- Use a desktop sidebar plus a compact mobile navigation treatment.
- Use component-based TypeScript structure with reusable cards, buttons, badges, upload UI, score rings, and charts.
- Use subtle Framer Motion transitions and keep all controls functional.

## 2. Deliver reliable resume upload and extraction
- Support PDF and DOCX files with file type and size validation.
- Show upload progress, selected-file details, remove/replace controls, and clear errors.
- Extract text with PDF.js and Mammoth.js in the browser.
- Detect empty or unreadable documents and do not silently analyze them.
- Let the user review and edit extracted content before analysis.

## 3. Deliver transparent resume analysis
- Accept job title, optional company, full job description, required skills, and optional experience requirements.
- Allow resume-only analysis while explaining that job-specific matching requires a job description.
- Calculate an application-generated overall score and ATS compatibility score with transparent explanations.
- Compare exact and related keyword matches, skills, experience, projects, education, and certifications.
- Never recommend skills the candidate does not genuinely possess or invent achievements, metrics, or hiring outcomes.
- Label the no-provider path as rule-based demo analysis, and keep the secure server AI seam free of exposed secrets.

## 4. Deliver detailed results and recommendations
- Show overall score, ATS compatibility, job match percentage, and resume quality indicator with animated rings.
- Show overall assessment, keyword matching, skill gaps, experience, projects, formatting, and education/certification sections.
- Explain how scores are calculated and distinguish strong, needs-improvement, and important-issue states.
- For every recommendation show current issue, why it matters, improvement, and faithful rewrite where appropriate.
- Provide AI Resume Improver interactions for summary, internship, project, bullet, action verb, concise, and target-role wording with before/after, accept/reject, edit, and copy behavior.

## 5. Deliver history, matcher, insights, and privacy controls
- Store only necessary analysis data, drafts, preferences, and history in LocalStorage.
- Dashboard statistics must be derived from stored application data, not hardcoded.
- Show recent analyses, quick actions, improvement suggestions, and score trends.
- Compare one resume against multiple job descriptions, show matching/missing skills, recommendations, and sort by match percentage.
- Show strongest skills, relevant projects, skills to develop, frequently missing requirements, and grounded learning areas.
- Provide settings for display name, theme preference, data export, clear history, deleting resume data, and privacy information.

## 6. Deliver the resume builder and export path
- Include personal information, summary, education, skills, internships/experience, projects, certifications, and achievements.
- Support add/remove, editing, reordering, live preview, three ATS-friendly templates, and PDF export.
- Keep templates readable and avoid decorative formatting that harms ATS extraction.

## 7. Validate and save the implementation
- Configure TypeScript diagnostics and managed runtime command.
- Keep `public/manus-routes.json` synchronized with the implemented page set.
- Verify the application builds successfully and the dev server responds on the configured port.
- Save the completed change as a canonical repository checkpoint.
