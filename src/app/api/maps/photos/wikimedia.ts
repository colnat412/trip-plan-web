type Page = {
  title: string;
  pageimage?: string;
  extract?: string;
  imageinfo?: {
    thumburl: string;
    descriptionurl: string;
    extmetadata: Record<string, { value: string }>;
  }[];
};
type WikiResult = { pages: Page[]; redirects?: { from: string; to: string }[] };

async function query(host: string, params: Record<string, string>, signal: AbortSignal): Promise<WikiResult> {
  const url = new URL('https://' + host + '/w/api.php');
  url.search = new URLSearchParams({ action: 'query', format: 'json', formatversion: '2', ...params }).toString();
  const response = await fetch(url, {
    cache: 'no-store', signal, redirect: 'error',
    headers: { 'User-Agent': 'ViVuPlacePhotos/1.0 (https://github.com/colnat412/vivu)' },
  });
  if (!response.ok) throw new Error('Wikimedia unavailable');
  return (await response.json()).query;
}

const normalize = (text: string) => text.normalize('NFD').replace(/[\u0300-\u036f]/g, '')
  .toLowerCase().replace(/đ/g, 'd').replace(/[^\p{L}\p{N}]+/gu, ' ').trim();

export function readPhoto(page: Page) {
  const info = page.imageinfo?.[0];
  if (!info) return;
  const meta = info.extmetadata;
  const license = meta.LicenseShortName?.value;
  const author = (meta.Attribution?.value || meta.Artist?.value || '').replace(/<[^>]*>/g, '')
    .replace(/&amp;/g, '&').trim();
  if (!author || !/^(CC BY [1-4]\.0|CC BY 2\.5|CC0|Public domain)$/.test(license)) return;
  const licenseUrl = meta.LicenseUrl?.value?.replace(/^http:/, 'https:');
  if (license.startsWith('CC BY') && !licenseUrl?.startsWith('https://creativecommons.org/licenses/by/')) return;
  if (!/^https:\/\/(upload|thumb)\.wikimedia\.org\/wikipedia\/commons\//.test(info.thumburl)
    || !info.descriptionurl?.startsWith('https://commons.wikimedia.org/wiki/File:')) return;
  return { src: info.thumburl.split('?')[0], source: info.descriptionurl, author, license,
    licenseUrl: licenseUrl?.startsWith('https://creativecommons.org/') ? licenseUrl : info.descriptionurl };
}

export async function lookupPhotos(titles: string[], destination: string, signal: AbortSignal) {
  const city = normalize(destination.split(',')[0]).replace(/^(tp|thanh pho|tinh) /, '')
    .replace(/^(hcm|tphcm|sai gon|ho chi minh city)$/, 'ho chi minh');
  if (city.length < 2) return [];
  const articles = await query('vi.wikipedia.org', {
    titles: titles.join('|'), redirects: '1', prop: 'pageimages|extracts', piprop: 'name',
    pilicense: 'free', pilimit: '20', exintro: '1', explaintext: '1', exchars: '900', exlimit: '20',
  }, signal);
  const matches = titles.flatMap(title => {
    const key = normalize(title);
    const target = articles.redirects?.find(r => normalize(r.from) === key)?.to ?? title;
    const page = articles.pages.find(p => normalize(p.title) === normalize(target));
    if (!page?.pageimage || !/\.(jpe?g|png|webp)$/i.test(page.pageimage)
      || !(' ' + normalize(page.extract ?? '') + ' ').includes(' ' + city + ' ')) return [];
    return [{ title, file: 'File:' + page.pageimage.replaceAll('_', ' ') }];
  });
  if (!matches.length) return [];
  const files = await query('commons.wikimedia.org', {
    titles: [...new Set(matches.map(m => m.file))].join('|'), prop: 'imageinfo', iiprop: 'extmetadata|url',
    iiextmetadatafilter: 'Artist|Attribution|LicenseShortName|LicenseUrl', iiurlwidth: '500',
  }, signal);
  return matches.flatMap(({ title, file }) => {
    const page = files.pages.find(p => p.title === file);
    const photo = page && readPhoto(page);
    return photo ? [{ title, ...photo }] : [];
  });
}
