import type { AnalysisReport, AppPrefs, BuilderData, MatcherJob, ResumeDraft } from '../types';

const keys = {
  reports: 'resumeai.reports',
  resume: 'resumeai.resume',
  jobs: 'resumeai.matcher-jobs',
  builder: 'resumeai.builder',
  prefs: 'resumeai.prefs',
} as const;

function read<T>(key: string, fallback: T): T {
  try {
    const value = window.localStorage.getItem(key);
    return value ? (JSON.parse(value) as T) : fallback;
  } catch {
    return fallback;
  }
}

function write<T>(key: string, value: T) {
  try {
    window.localStorage.setItem(key, JSON.stringify(value));
  } catch {
    // Private browsing and storage quotas should not break the workspace.
  }
}

export const defaultPrefs: AppPrefs = { displayName: 'there', theme: 'dark', privacyAccepted: false };
export const loadReports = () => read<AnalysisReport[]>(keys.reports, []);
export const saveReports = (value: AnalysisReport[]) => write(keys.reports, value);
export const loadResume = () => read<ResumeDraft | null>(keys.resume, null);
export const saveResume = (value: ResumeDraft | null) => write(keys.resume, value);
export const loadJobs = () => read<MatcherJob[]>(keys.jobs, []);
export const saveJobs = (value: MatcherJob[]) => write(keys.jobs, value);
export const loadBuilder = (): BuilderData | null => read<BuilderData | null>(keys.builder, null);
export const saveBuilder = (value: BuilderData) => write(keys.builder, value);
export const loadPrefs = () => read<AppPrefs>(keys.prefs, defaultPrefs);
export const savePrefs = (value: AppPrefs) => write(keys.prefs, value);

export function downloadJson(filename: string, data: unknown) {
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  anchor.click();
  URL.revokeObjectURL(url);
}

export function clearStoredData() {
  Object.values(keys).forEach((key) => window.localStorage.removeItem(key));
}
