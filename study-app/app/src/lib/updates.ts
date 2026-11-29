// Checks GitHub Releases for a newer APK. The build number is baked in by CI (EXPO_PUBLIC_BUILD);
// local and web builds have none and never prompt. Free: public GitHub API, one request per launch.
import { Platform } from 'react-native';

const REPO = 'muhammadali271617-sys/Project-analyse';
export const BUILD = Number(process.env.EXPO_PUBLIC_BUILD ?? 0);

export type Update = { build: number; url: string; notes: string };

export async function checkForUpdate(): Promise<Update | null> {
  if (Platform.OS !== 'android' || !BUILD) return null;
  try {
    const r = await fetch(`https://api.github.com/repos/${REPO}/releases/latest`, { headers: { Accept: 'application/vnd.github+json' } });
    if (!r.ok) return null;
    const rel = await r.json();
    const build = Number(String(rel.tag_name ?? '').replace('apk-', ''));
    const apk = (rel.assets ?? []).find((a: { name: string }) => a.name.endsWith('.apk'));
    if (!build || build <= BUILD || !apk) return null;
    return { build, url: apk.browser_download_url, notes: rel.body ?? '' };
  } catch {
    return null; // offline: try next launch
  }
}
