// Checks GitHub Releases for a newer APK. The build number is baked in by CI (EXPO_PUBLIC_BUILD);
// local and web builds have none and never prompt. Free: public GitHub API, one request per launch.
import { Platform } from 'react-native';

import { APP } from './variant';

const REPO = 'muhammadali271617-sys/Project-analyse';
export const BUILD = Number(process.env.EXPO_PUBLIC_BUILD ?? 0);

export type Update = { build: number; url: string; notes: string };

export async function checkForUpdate(): Promise<Update | null> {
  if (Platform.OS !== 'android' || !BUILD) return null;
  try {
    // Both apps publish to the same repository, so look for the newest release with this app's tag prefix.
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases?per_page=30`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) return null;
    const list: { tag_name?: string; draft?: boolean }[] = await r.json();
    const rel = (list as ({ tag_name?: string; draft?: boolean; assets?: { name: string; browser_download_url: string }[]; body?: string })[])
      .filter((x) => !x.draft && /^\d+$/.test(String(x.tag_name ?? '').slice(APP.tagPrefix.length)) && String(x.tag_name).startsWith(APP.tagPrefix))
      .sort((a, b) => Number(String(b.tag_name).slice(APP.tagPrefix.length)) - Number(String(a.tag_name).slice(APP.tagPrefix.length)))[0];
    if (!rel) return null;
    const build = Number(String(rel.tag_name ?? '').slice(APP.tagPrefix.length));
    const apk = (rel.assets ?? []).find((a: { name: string }) => a.name.endsWith('.apk'));
    if (!build || build <= BUILD || !apk) return null;
    return { build, url: apk.browser_download_url, notes: rel.body ?? '' };
  } catch {
    return null; // offline: try next launch
  }
}
