export interface AppReleaseNote {
  version: string;
  date: string | null;
  changes: string[];
}

// Release Please emits stable SemVer headings, optionally wrapped in compare links.
// Keep release content as plain text; never render commit messages as HTML.
export const parseReleaseNotes = (markdown: string, currentVersion: string): AppReleaseNote[] => {
  const stableVersion = /^(\d+)\.(\d+)\.(\d+)$/;
  if (!stableVersion.test(currentVersion)) return [];
  const current = currentVersion.split('.').map(Number);
  const notes: AppReleaseNote[] = [];
  let release: AppReleaseNote | null = null;
  for (const line of markdown.split(/\r?\n/)) {
    const heading = line.match(/^#{1,3}\s+\[?v?(\d+\.\d+\.\d+)(?=\]|\s|$)/);
    if (heading || /^#{1,2}\s/.test(line)) {
      release = null;
      if (!heading) continue;
      const version = heading[1];
      const parts = version.split('.').map(Number);
      const difference = parts.map((part, index) => part - current[index]).find(part => part !== 0) ?? 0;
      if (difference > 0 || notes.some(note => note.version === version)) continue;
      release = { version, date: line.match(/\((\d{4}-\d{2}-\d{2})\)\s*$/)?.[1] ?? null, changes: [] };
      notes.push(release);
      if (notes.length > 10) { notes.pop(); break; }
    } else if (release && /^\s*[-*]\s+/.test(line) && release.changes.length < 100) {
      const text = line.replace(/^\s*[-*]\s+/, '')
        .replace(/\[([^\]]+)\]\([^)]*\)/g, '$1')
        .replace(/\s*\([a-f\d]{7,40}\)\s*$/i, '')
        .replace(/\*\*([^*]+)\*\*/g, '$1')
        .replace(/`([^`]+)`/g, '$1').trim();
      if (text) release.changes.push(text);
    }
  }
  return notes;
};
