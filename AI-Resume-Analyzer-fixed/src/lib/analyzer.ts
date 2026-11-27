import type { AnalysisReport, JobProfile, KeywordMatch, Recommendation, SectionReview } from '../types';

const technicalDictionary = ['javascript', 'typescript', 'react', 'next.js', 'node.js', 'python', 'java', 'sql', 'html', 'css', 'git', 'github', 'aws', 'docker', 'figma', 'excel', 'tableau', 'power bi', 'mongodb', 'postgresql', 'firebase', 'rest api', 'graphql', 'machine learning', 'data analysis'];
const softDictionary = ['communication', 'leadership', 'collaboration', 'teamwork', 'problem solving', 'adaptability', 'ownership', 'mentoring', 'presentation', 'stakeholder'];
const relatedMap: Record<string, string[]> = {
  javascript: ['js', 'ecmascript'],
  typescript: ['ts'],
  react: ['react.js', 'frontend', 'front-end'],
  'node.js': ['node', 'express'],
  sql: ['mysql', 'postgres', 'database'],
  python: ['pandas', 'numpy', 'django', 'flask'],
  aws: ['cloud', 'ec2', 's3'],
  communication: ['written communication', 'verbal communication'],
  'problem solving': ['debugging', 'analytical'],
};
const headings: Record<string, RegExp> = {
  summary: /(?:^|\n)\s*(professional summary|summary|profile|objective)\s*(?:\n|$)/i,
  experience: /(?:^|\n)\s*(experience|work experience|employment|internship)\s*(?:\n|$)/i,
  projects: /(?:^|\n)\s*(projects|selected projects|academic projects)\s*(?:\n|$)/i,
  education: /(?:^|\n)\s*(education|academic background)\s*(?:\n|$)/i,
  skills: /(?:^|\n)\s*(skills|technical skills|core competencies)\s*(?:\n|$)/i,
  certifications: /(?:^|\n)\s*(certifications|licenses)\s*(?:\n|$)/i,
};

const stopWords = new Set(`a about above across after all also an and any are as at be been being but by can could do does each etc for from had has have having how if in into is it its may more most must need no not of on one or other our out over per should so some such than that the their them then there these they this those through to under until up us use using very was we well were what when where which while who will with within without would you your
looking seeking join ability able strong good great excellent preferred required requirements requirement responsibilities responsibility qualifications qualification experience experienced years year plus minimum least including include includes etc candidate candidates role roles position job team teams company customers customer work working works new related ideal opportunity benefits skills skill knowledge understanding familiarity proficiency proficient hands-on high based across collaborate day daily build building`.split(/\s+/));

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9+#.\s-]/g, ' ');
const contains = (text: string, term: string) => new RegExp(`(?:^|[^a-z0-9+#])${term.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?:$|[^a-z0-9+#])`, 'i').test(text);
const unique = (items: string[]) => [...new Set(items.filter(Boolean))];
const cap = (value: number) => Math.max(0, Math.min(100, Math.round(value)));

function extractJobTerms(job: JobProfile): string[] {
  const combined = `${job.description} ${job.requiredSkills} ${job.experienceRequirements}`.toLowerCase();
  // 1. Skills the user listed explicitly (kept as phrases, e.g. "rest api").
  const listed = job.requiredSkills.toLowerCase().split(/[,;\n|·•]+/).map((item) => item.trim().replace(/^[.\s]+|[.\s]+$/g, '')).filter((item) => item.length > 1);
  // 2. Known multi-word and single-word skills found anywhere in the job text.
  const known = [...technicalDictionary, ...softDictionary].filter((term) => contains(normalize(combined), term));
  // 3. Remaining meaningful words, with filler words removed.
  const words = combined.split(/[^a-z0-9+#.]+/).map((word) => word.replace(/^\.+|\.+$/g, '')).filter((word) => word.length > 2 && !stopWords.has(word) && !/^\d+$/.test(word));
  return unique([...listed, ...known, ...words]);
}

function rewriteFaithfully(text: string) {
  return text
    .replace(/\bhelped\b/gi, 'Supported')
    .replace(/\bworked on\b/gi, 'Contributed to')
    .replace(/\bresponsible for\b/gi, 'Delivered')
    .replace(/\bmade\b/gi, 'Built')
    .replace(/\bused\b/gi, 'Applied');
}

function reviewSections(text: string, jobText: string): SectionReview[] {
  const reviews: SectionReview[] = [];
  const normalized = normalize(text);
  const job = normalize(jobText);
  Object.entries(headings).forEach(([section, pattern]) => {
    const present = pattern.test(text);
    const body = present ? normalized.slice(Math.max(0, normalized.indexOf(section) - 20), normalized.indexOf(section) + 500) : '';
    const status = !present ? 'missing' : body.length > 90 ? 'strong' : 'improve';
    const label = section.charAt(0).toUpperCase() + section.slice(1);
    let note = present ? `${label} is present in the extracted text.` : `No standard ${label.toLowerCase()} heading was detected.`;
    if (present && section === 'projects' && !/\b(built|developed|implemented|created|launched|designed)\b/i.test(body)) note = 'Projects are present, but the extracted descriptions could use clearer action verbs.';
    if (present && section === 'experience' && !/\b(20\d{2}|19\d{2}|intern|worked|led|managed)\b/i.test(body)) note = 'Experience is present, but dates or scope are not obvious in the extracted text.';
    if (section === 'summary' && present && job && body.length < 180) note = 'The summary is present but brief; connect it to the target role using only evidence already in the resume.';
    reviews.push({ section: label, status, note, rewrite: present && (section === 'projects' || section === 'experience') ? rewriteFaithfully(text.slice(0, 280)) : undefined });
  });
  return reviews;
}

function recommendation(id: string, tone: Recommendation['tone'], issue: string, why: string, improvement: string, example?: string): Recommendation {
  return { id, tone, issue, why, improvement, example };
}

export function analyzeResume(resumeText: string, job: JobProfile): AnalysisReport {
  const text = normalize(resumeText);
  const jobText = normalize(`${job.description} ${job.requiredSkills} ${job.experienceRequirements}`);
  const jobTerms = extractJobTerms(job);
  const skillTerms = unique([...technicalDictionary, ...softDictionary]);
  const matchedKeywords: KeywordMatch[] = [];
  const missingKeywords: string[] = [];

  jobTerms.slice(0, 30).forEach((term) => {
    const exact = contains(text, term);
    const related = !exact && relatedMap[term]?.some((alias) => contains(text, alias));
    if (exact) matchedKeywords.push({ term, type: 'exact', context: 'Exact phrase found in the extracted resume text.' });
    else if (related) matchedKeywords.push({ term, type: 'related', context: 'A related phrase was found; verify that it represents the same capability.' });
    else if (!missingKeywords.includes(term)) missingKeywords.push(term);
  });

  const technicalSkills = skillTerms.filter((term) => technicalDictionary.includes(term) && contains(text, term));
  const softSkills = skillTerms.filter((term) => softDictionary.includes(term) && contains(text, term));
  const relevantSkills = unique([...technicalSkills, ...softSkills].filter((skill) => !jobText || contains(jobText, skill) || relatedMap[skill]?.some((alias) => contains(jobText, alias))));
  const hasContact = /@|\+?\d[\d ()-]{7,}/.test(resumeText);
  const sectionReviews = reviewSections(resumeText, `${job.description}\n${job.requiredSkills}`);
  const presentSections = sectionReviews.filter((section) => section.status !== 'missing').length;
  const structure = cap(38 + presentSections * 8 + (hasContact ? 10 : 0) + (resumeText.length > 500 ? 8 : 0));
  const evidence = cap(28 + (/[•*-]/.test(resumeText) ? 12 : 0) + (/(built|developed|implemented|led|improved|created|designed)/i.test(resumeText) ? 16 : 0) + (/(19|20)\d{2}/.test(resumeText) ? 8 : 0));
  const tailoring = job.description.trim() ? cap(30 + Math.min(42, matchedKeywords.length * 5) + (job.requiredSkills.trim() ? 12 : 0)) : 45;
  const atsScore = cap(structure * 0.55 + evidence * 0.25 + (hasContact ? 12 : 0) + (presentSections >= 4 ? 8 : 0));
  const matchScore = job.description.trim() || job.requiredSkills.trim() ? cap(matchedKeywords.length / Math.max(1, matchedKeywords.length + missingKeywords.length) * 100) : null;
  const overallScore = cap(atsScore * 0.42 + evidence * 0.28 + tailoring * 0.3);
  const qualityLabel = overallScore >= 80 ? 'Strong signal' : overallScore >= 60 ? 'Promising foundation' : 'Needs a clearer signal';

  const recs: Recommendation[] = [];
  if (!hasContact) recs.push(recommendation('contact', 'important', 'Contact details were not confidently detected.', 'Recruiters need a reliable way to reach you, and parsers usually look for an email and phone number near the top.', 'Verify that an email address and phone number appear as selectable text in the header.'));
  const missingSections = sectionReviews.filter((section) => section.status === 'missing');
  if (missingSections.length) recs.push(recommendation('sections', 'improve', `Standard sections are missing: ${missingSections.map((section) => section.section).join(', ')}.`, 'Consistent headings make a resume easier to scan and reduce ambiguity during extraction.', `Add only the missing sections that are relevant to your background, using the standard heading names detected here.`));
  if (/(responsible for|worked on|helped|did)\b/i.test(resumeText)) recs.push(recommendation('verbs', 'improve', 'Some bullets use passive or generic phrasing.', 'Specific action verbs make your contribution easier to understand without changing the underlying facts.', 'Replace generic openings with precise verbs that describe what you actually did.', 'Example pattern: “Worked on X” → “Contributed to X” (confirm the wording is accurate before using it).'));
  if (!/(%|\b\d+\b)/.test(resumeText)) recs.push(recommendation('evidence', 'improve', 'No measurable evidence was detected in the extracted text.', 'Metrics are useful when they are real because they show scope or outcome; do not add numbers you cannot support.', 'Where you genuinely have evidence, add scope, volume, time, or outcome to the relevant bullet.'));
  if (missingKeywords.length) recs.push(recommendation('keywords', 'important', `${missingKeywords.slice(0, 5).join(', ')}${missingKeywords.length > 5 ? ` and ${missingKeywords.length - 5} more` : ''} were not found.`, 'These are terms from the supplied job description, not a recommendation to claim new skills.', 'Use a missing term only if your existing experience genuinely supports it; otherwise treat it as a learning gap.'));
  if (!recs.length) recs.push(recommendation('polish', 'strong', 'The core structure is readable and role-aligned.', 'The current extraction shows a useful foundation for a targeted application.', 'Keep tailoring the strongest evidence to each job description and review the original visual formatting before sending.'));

  const overallAssessment = job.description.trim() ? `${qualityLabel}. The assessment combines extracted structure, evidence signals, and the match against the job text you supplied. It is an application-generated assessment, not an official ATS score.` : `${qualityLabel}. The assessment focuses on extracted structure and evidence because no job description was supplied. Add one when you want job-specific matching.`;
  return {
    id: crypto.randomUUID(), createdAt: new Date().toISOString(), resumeName: 'Current resume', resumeText, job,
    mode: 'rule-based demo', overallScore, atsScore, matchScore, qualityLabel, overallAssessment,
    matchedKeywords: unique(matchedKeywords.map((item) => item.term)).map((term) => matchedKeywords.find((item) => item.term === term)!), missingKeywords,
    technicalSkills, softSkills, relevantSkills, experienceNotes: sectionReviews.filter((section) => section.section === 'Experience').map((section) => section.note), projectNotes: sectionReviews.filter((section) => section.section === 'Projects').map((section) => section.note), educationNotes: sectionReviews.filter((section) => ['Education', 'Certifications'].includes(section.section)).map((section) => section.note), recommendations: recs, sectionReviews, breakdown: { structure, evidence, tailoring },
  };
}

export function faithfulRewrite(text: string, focus: string) {
  const rewrite = rewriteFaithfully(text).trim();
  if (focus.startsWith('concise')) return rewrite.split(/\n/).map((line) => line.trim()).filter(Boolean).slice(0, 3).join('\n');
  return rewrite || text;
}
