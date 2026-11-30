/**
 * One entry per tested doc page of https://docs.copilotkit.ai/ag2, in the order the clips are
 * numbered. docUrl, demoUrl and the filename are derived from project.config.ts.
 * The quickstart is defined here; the other pages live in pages-a.ts, pages-b.ts and pages-c.ts.
 *
 * Every demo route is served from the root of the app (demoSuffix is ''), because this harness
 * puts each doc page on its own route rather than a `/demo-chat` sub-page.
 *
 * Not registered: Intelligence, Backend and Deploy pages (out of scope), and the pages that say
 * "Not available for AG2 yet" (Reasoning, Reasoning Messages, JSON Render, Hashbrown).
 */
import { definePages } from '../core/types';
import { PAGES_A } from './pages-a';
import { PAGES_B } from './pages-b';
import { PAGES_C } from './pages-c';

/** Registered but not recorded, with the reason printed on every run. */
export const SKIP_RECORDING: Record<string, string> = {};

export const PAGES = definePages([
  {
    id: 'quickstart', name: 'Quickstart', videoName: 'Quickstart',
    docPath: 'quickstart', route: '',
    ideFile: 'backend/run_ag_ui.py', startLine: 1, endLine: 27,
    extraTabs: [
      { filePath: 'frontend/app/api/copilotkit/route.ts', startLine: 1, endLine: 31 },
      { filePath: 'frontend/app/layout.tsx', startLine: 1, endLine: 17 },
      { filePath: 'frontend/app/page.tsx', startLine: 1, endLine: 12 },
    ],
    prompt: 'Tell me in one sentence what you can help me with.',
  },
  ...PAGES_A,
  ...PAGES_B,
  ...PAGES_C,
]);
