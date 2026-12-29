import type { Person } from './PeopleList';
import type { PostBusiness } from './PostCard';

export const CAFE: PostBusiness = { name: { en: 'Al-Saha Café', ar: 'مقهى الساحة' }, tone: 1, verified: true, open: true, distance: '525 m', area: { en: 'Saksakiyeh', ar: 'السكسكية' } };
export const BAKERY: PostBusiness = { name: { en: 'Furn Al-Day’a', ar: 'فرن الضيعة' }, tone: 4, verified: true, open: false, distance: '1.6 km', area: { en: 'Saksakiyeh', ar: 'السكسكية' } };
export const FASHION: PostBusiness = { name: { en: 'Nour Fashion', ar: 'نور للأزياء' }, tone: 3, verified: true, open: true, distance: '18 km', area: { en: 'Saida', ar: 'صيدا' } };

const towns = ['Saksakiyeh, near the square', 'Saida, Riad Al Solh street', 'Nabatieh, Hospital road', 'Ghaziyeh, Main road', 'Sarafand, Seaside road', 'Adloun, near the school'];
const names = ['Mohammad Alloul', 'Rima Khalil', 'Hassan Saad', 'Zeinab Hamdan', 'Nadim Fares', 'Joelle Abboud', 'Ali Kanso', 'Maya Saleh', 'Hussein Mrad', 'Rana Daher', 'Omar Zein', 'Sara Haidar', 'Fadi Nasser'];
export const PEOPLE: Person[] = names.map((n, i) => ({
  id: `u${i}`, name: n, tone: ((i % 5) + 1) as 1, address: towns[i % towns.length],
  phone: `+961 7${i % 10} ${String(100 + ((i * 37) % 900)).padStart(3, '0')} ${String(200 + ((i * 53) % 800)).padStart(3, '0')}`,
}));
