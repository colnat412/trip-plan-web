export const commands = {
  guide: ['guide', 'huong-dan'], help: ['help', 'tro-giup'], trip: ['trip', 'chuyen-di'],
  plan: ['plan', 'lich-trinh'], budget: ['budget', 'ngan-sach'], expense: ['expense', 'chi-tieu'],
  split: ['split', 'chia-tien'], explore: ['explore', 'kham-pha'], weather: ['weather', 'thoi-tiet'],
  new: ['new', 'moi'],
};
export type Command = keyof typeof commands;
export const keys = Object.keys(commands) as Command[];
export const places = {
  dalat: 'Đà Lạt', danang: 'Đà Nẵng', hanoi: 'Hà Nội', hcm: 'TP Hồ Chí Minh',
  hue: 'Huế', hoian: 'Hội An', phuquoc: 'Phú Quốc', nhatrang: 'Nha Trang',
  sapa: 'Sa Pa', halong: 'Hạ Long', vungtau: 'Vũng Tàu', cantho: 'Cần Thơ',
};
export const topics = ['visit', 'food', 'tips', 'evening', 'rain', 'family', 'dinner', 'breakfast'] as const;
export function normalize(text: string) {
  return text.trim().toLowerCase().normalize('NFD').replace(/\p{M}/gu, '').replaceAll('đ', 'd');
}
export function guideTopic(q: string) {
  if (/chia tien|split|balances|who pays/.test(q)) return 'split';
  if (/chi tieu|khoan chi|chi phi|expense/.test(q)) return 'expense';
  if (/hoat dong|lich trinh|dia diem|plan|itinerary|activity|activities/.test(q)) return 'plan';
  return null;
}

export function resolve(text: string): Command | 'unknown' | 'members' | 'create' | 'sovereignty' {
  const q = normalize(text);
  const word = q.split(/\s/)[0];
  const command = word.startsWith('/') ? keys.find(key => commands[key].includes(word.slice(1))) : undefined;
  if (word.startsWith('/') && command !== 'guide') return command ?? 'unknown';
  const words = q.replace(/[^a-z0-9]+/g, ' ');
  if (/\b(hoang sa|truong sa)\b/.test(words) &&
      /\b((cua|thuoc|thuoc ve|la) (ai|nuoc nao|quoc gia nao)|ai (co|nam|so huu) chu quyen|(nuoc|quoc gia) nao co chu quyen)\b/.test(words)) {
    return 'sovereignty';
  }
  if (/them thanh vien|moi ban|moi thanh vien|them ban|invite|add member/.test(q)) return 'members';
  if (/tao chuyen|create.*trip|new trip/.test(q)) return 'create';
  if (command || /huong dan|how (do|to)|lam sao|cach |nhu the nao/.test(q) ||
      (guideTopic(q) && /\b(them|ghi|tao|o dau|add|record|where)\b/.test(q))) return 'guide';
  if (/chia tien|cong no|\bno (ai|toi|bao)|owe|settle/.test(q)) return 'split';
  if (/ngan sach|con bao nhieu|con lai|budget|money left/.test(q)) return 'budget';
  if (/chi tieu|khoan chi|chi phi|da chi|da tieu|toi chi|toi tieu|spent|spending|expense/.test(q)) return 'expense';
  if (/thoi tiet|weather/.test(q)) return 'weather';
  if (/lich trinh|ke hoach|ngay \d+|itinerary|schedule|day \d+/.test(q)) return 'plan';
  if (/chuyen di|my trip/.test(q)) return 'trip';
  if (/\b(kinh nghiem|tips|an dau|an toi|an sang|di choi|vui choi|tham quan|an gi|mon ngon|mon an|dac san|choi gi|gi choi|di dau|du lich|food|visit|travel|kham pha|what to do|things to do|where to eat)\b/.test(q)) return 'explore';
  if (/^(xin chao|chao|hello|hi|help|tro giup)\b/.test(q)) return 'help';
  return 'unknown';
}

export function travelPlace(text: string) {
  const words = ' ' + normalize(text).replace(/[^a-z0-9]+/g, ' ').trim() + ' ';
  if (/ (ho chi minh|sai gon|saigon|tphcm|tp hcm) /.test(words)) return 'hcm';
  return (Object.keys(places) as (keyof typeof places)[]).find(key =>
    [key, normalize(places[key])].some(name => words.includes(' ' + name + ' ')));
}

export function travelTopic(text: string) {
  const q = normalize(text);
  if (/\b(an toi|bua toi|dinner)\b/.test(q)) return 'dinner';
  if (/\b(an sang|bua sang|breakfast)\b/.test(q)) return 'breakfast';
  if (/\b(mon|an gi|an dau|dac san|food|eat|cuisine)\b/.test(q)) return 'food';
  if (/kinh nghiem|luu y|meo|tips|advice/.test(q)) return 'tips';
  if (/\b(troi mua|ngay mua|khi mua|rainy|raining)\b/.test(q)) return 'rain';
  if (/\b(tre em|tre nho|con nho|em be|kids|children)\b/.test(q)) return 'family';
  if (/\b(buoi toi|toi nay|ve dem|ban dem|evening|at night)\b/.test(q)) return 'evening';
  return 'visit';
}
