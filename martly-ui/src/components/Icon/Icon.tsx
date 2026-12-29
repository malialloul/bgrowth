import {
  AtSign, BadgeCheck, Ban, Bell, Book, Bookmark, Box, Briefcase, Cake, Calendar, Camera, Car, ChartColumn, Check, ChevronDown,
  ChevronLeft, ChevronRight, ChevronUp, Clock, Coffee, Copy, Download, Dumbbell, Ellipsis, Eye, FileArchive, Flag, Flame, Funnel,
  Gift, Globe, Hammer, Heart, HeartPulse, House, Image, Inbox, Info, Key, Languages, Laptop, LayoutDashboard, LayoutGrid, Leaf, Link,
  LocateFixed, Lock, LogOut, Mail, MapPin, Megaphone, Merge, MessageCircle, Minus, Monitor, Moon, Pause, PawPrint, Pencil, Percent,
  Phone, Play, Plus, Printer, QrCode, Receipt, RefreshCw, ScanLine, Scissors, Search, Send, Share2, Shield, Shirt, ShoppingBag,
  ShoppingCart, SlidersHorizontal, Sofa, Star, Store, Sun, Tag, ThumbsDown, ThumbsUp, Trash, TriangleExclamationPoint, Truck, Type,
  Upload, User, UserPlus, Users, Utensils, Video, VolumeX, Vote, Warehouse, Wrench, X, type LucideIcon, type LucideProps,
} from 'lucide-react';
import { forwardRef } from 'react';

/* WhatsApp is a brand mark, so it is drawn here (lucide has no brand icons). */
const WhatsApp = forwardRef<SVGSVGElement, LucideProps>(({ size = 24, strokeWidth = 1.9, ...rest }, ref) => (
  <svg ref={ref} xmlns="http://www.w3.org/2000/svg" width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor"
    strokeWidth={strokeWidth} strokeLinecap="round" strokeLinejoin="round" {...rest}>
    <path d="M3.5 20.5l1.2-4.1A8.5 8.5 0 1 1 8 19.6z" />
    <path d="M9 8.6c.3-.6.6-.7 1-.7h.5c.2 0 .4.1.5.4l.7 1.6c.1.3 0 .5-.2.7l-.5.6c.6 1.1 1.5 2 2.6 2.6l.6-.5c.2-.2.5-.3.7-.2l1.6.7c.3.1.4.3.4.6v.4c0 .5-.2.8-.7 1.1-.6.3-1.5.4-2.6 0a8 8 0 0 1-4.3-4.2C8.8 10.3 8.8 9.3 9 8.6z" />
  </svg>
));
WhatsApp.displayName = 'WhatsApp';

/** The Martly icon names (the same names the prototype used) and the icon each one draws. */
export const ICONS = {
  home: House, search: Search, flame: Flame, bell: Bell, user: User, users: Users, heart: Heart, bookmark: Bookmark, share: Share2,
  phone: Phone, wa: WhatsApp as unknown as LucideIcon, msg: MessageCircle, inbox: Inbox, plus: Plus, minus: Minus, x: X, check: Check,
  lock: Lock, mail: Mail, key: Key, right: ChevronRight, left: ChevronLeft, down: ChevronDown, up: ChevronUp, clock: Clock, pin: MapPin,
  globe: Globe, sun: Sun, moon: Moon, monitor: Monitor, sliders: SlidersHorizontal, store: Store, chart: ChartColumn, shield: Shield,
  verified: BadgeCheck, flag: Flag, trash: Trash, edit: Pencil, image: Image, video: Video, text: Type, download: Download, print: Printer,
  qr: QrCode, refresh: RefreshCw, upload: Upload, link: Link, logout: LogOut, truck: Truck, tag: Tag, eye: Eye, ban: Ban, mute: VolumeX,
  at: AtSign, userplus: UserPlus, cal: Calendar, pause: Pause, grid: LayoutGrid, copy: Copy, coffee: Coffee, shirt: Shirt, camera: Camera,
  wrench: Wrench, scissors: Scissors, cake: Cake, send: Send, alert: TriangleExclamationPoint, merge: Merge, percent: Percent, box: Box,
  locate: LocateFixed, layout: LayoutDashboard, play: Play, more: Ellipsis, lang: Languages, zip: FileArchive, info: Info, filter: Funnel,
  thumb: ThumbsUp, thumbdown: ThumbsDown, star: Star, utensils: Utensils, cart: ShoppingCart, bag: ShoppingBag, health: HeartPulse,
  laptop: Laptop, sofa: Sofa, hammer: Hammer, car: Car, gift: Gift, book: Book, dumbbell: Dumbbell, briefcase: Briefcase, paw: PawPrint,
  leaf: Leaf, warehouse: Warehouse, receipt: Receipt, scan: ScanLine, megaphone: Megaphone, poll: Vote,
} satisfies Record<string, LucideIcon>;

export type IconName = keyof typeof ICONS;
const SIZES = { sm: 16, md: 20, lg: 28 } as const;

export interface IconProps extends Omit<LucideProps, 'size' | 'ref'> {
  name: IconName;
  /** sm 16px · md 20px · lg 28px, or a number of pixels */
  size?: keyof typeof SIZES | number;
  /** Mirror in right-to-left layouts (arrows and chevrons that point "forward") */
  flipInRtl?: boolean;
  /** Accessible name. Leave it out for decorative icons next to text. */
  label?: string;
}

/** A Martly icon: 24px grid, 1.9 stroke, round caps. Decorative unless it gets a label. */
export function Icon({ name, size = 'md', flipInRtl, label, style, ...rest }: IconProps) {
  const C = ICONS[name];
  const px = typeof size === 'number' ? size : SIZES[size];
  return (
    <C size={px} strokeWidth={1.9} aria-hidden={label ? undefined : true} aria-label={label} role={label ? 'img' : undefined}
      style={{ flex: 'none', ...(flipInRtl ? { transform: 'scaleX(var(--rtl-flip, 1))' } : null), ...style }} {...rest} />
  );
}
