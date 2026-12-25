// Everything that changes with a release lives here.

export type App = 'Ship' | 'Muso';

/** The Android apps' versions, as in each app's pubspec.yaml. */
export const versions: Record<App, string> = { Ship: '1.3.2', Muso: '1.4.0' };

/** Installs below this must update before they can be used (needs an app that reads min_version). */
export const minVersions: Record<App, string> = { Ship: '1.0.0', Muso: '1.0.0' };

/** Shown in the header: both apps' current versions. */
export const versionLabel = `Ship ${versions.Ship} · Muso ${versions.Muso}`;

/** The 64-bit APKs' sizes, rounded to the nearest MB. */
export const sizeMb: Record<App, number> = { Ship: 27, Muso: 27 };

// The APKs are files on GitHub Releases, named like similynk-ship-v1.3.1.apk and
// similynk-ship-v1.3.1-32bit.apk. When both apps update together they share one
// release; an app that updates on its own gets its own tag here.
/** The GitHub release tag that holds each app's current APKs. */
export const releaseTags: Record<App, string> = { Ship: 'similynk-v1.3.3', Muso: 'similynk-v1.4' };

export const RELEASES_PAGE = 'https://github.com/similynk/similynk/releases';

export function apkUrl(app: App, bits: 64 | 32 = 64) {
  const slug = app.toLowerCase();
  const v = versions[app];
  return `${RELEASES_PAGE}/download/${releaseTags[app]}/similynk-${slug}-v${v}${bits === 32 ? '-32bit' : ''}.apk`;
}

export const webApps: Record<App, string> = {
  Ship: 'https://ship.similynk.com',
  Muso: 'https://muso.similynk.com',
};

export const latest = {
  badge: 'Muso 1.4.0: Muso Pro, a new Explore made for you, and downloading part of a song',
  href: '/docs/updates/',
};

/** The strip under the hero: the newest release's highlights. */
export const whatsNew = {
  version: versions.Muso,
  items: [
    { bold: 'Muso Pro', rest: 'from ₹58 a month', href: '/docs/muso/#muso-pro' },
    { bold: 'Co-hosts', rest: 'in Rooms', href: '#muso' },
    { bold: 'Explore', rest: 'picked for you', href: '/docs/muso/#music-for-you' },
    { bold: 'Part of a song', rest: 'to download', href: '/docs/muso/#downloads' },
  ],
};

// Shared profile links (similynk.com/u/<id or Pro link>) read the public
// profile card. The publishable key is meant to be public: signed out, it can
// only call functions open to everyone, like profile_id and profile_card.
export const SUPABASE_URL = 'https://egfrqnixuwsjhmvrrvbk.supabase.co';
export const SUPABASE_KEY = 'sb_publishable_1pxVNZ4XT91kb39sNQ4aMQ_XcaCPANI';
