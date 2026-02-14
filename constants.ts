import { Leader, NewsItem, Publication, Event, NavItem } from './types';

export const NAV_ITEMS: NavItem[] = [
  { label: 'হোম', href: '#home' },
  { 
    label: 'আমাদের সম্পর্কে', 
    href: '#about',
    subItems: [
      { label: 'ইতিহাস', href: '#history' },
      { label: 'গঠনতন্ত্র', href: '#constitution' },
      { label: 'লক্ষ্য ও উদ্দেশ্য', href: '#mission' }
    ]
  },
  { label: 'নেতৃবৃন্দ', href: '#leadership' },
  { label: 'কার্যক্রম', href: '#activities' },
  { label: 'প্রকাশনা', href: '#library' },
  { label: 'যোগাযোগ', href: '#contact' }
];

export const NEWS_ITEMS: NewsItem[] = [
  { id: 1, headline: 'দেশজুড়ে শান্তি সমাবেশ সফল করার আহ্বান আমীরে জামায়াতের।' },
  { id: 2, headline: 'বন্যা দুর্গত এলাকায় ত্রাণ বিতরণ কার্যক্রম অব্যাহত।' },
  { id: 3, headline: 'আগামী শুক্রবার ঢাকায় মহাসমাবেশের ঘোষণা।' },
  { id: 4, headline: 'শিক্ষা সংস্কারে নতুন রূপরেখা প্রস্তাব করলো ছাত্র সংগঠন।' }
];

export const LEADERS: Leader[] = [
  {
    id: 1,
    name: 'ডাঃ শফিকুর রহমান',
    title: 'আমীরে জামায়াত',
    image: 'https://picsum.photos/400/400?random=1',
    bio: 'বিশিষ্ট চিকিৎসক ও রাজনীতিবিদ, যিনি দলের আমীর হিসেবে দায়িত্ব পালন করছেন। তিনি সামাজিক ন্যায়বিচার প্রতিষ্ঠায় নিরলস কাজ করে যাচ্ছেন।'
  },
  {
    id: 2,
    name: 'অধ্যাপক মিয়া গোলাম পরওয়ার',
    title: 'সেক্রেটারি জেনারেল',
    image: 'https://picsum.photos/400/400?random=2',
    bio: 'সাবেক সংসদ সদস্য এবং দলের সাংগঠনিক ভিত্তি মজবুত করার প্রধান কারিগর। রাজনৈতিক প্রজ্ঞা ও দূরদর্শিতার জন্য তিনি সুপরিচিত।'
  }
];

export const PUBLICATIONS: Publication[] = [
  { id: 1, title: 'ইসলামী আন্দোলনের ভবিষ্যৎ', category: 'বই', date: 'জানুয়ারি ২০২৪', downloadUrl: '#' },
  { id: 2, title: 'সদস্য নির্দেশিকা', category: 'পুস্তিকা', date: 'ফেব্রুয়ারি ২০২৪', downloadUrl: '#' },
  { id: 3, title: 'অর্থনৈতিক রূপরেখা', category: 'পলিসি পেপার', date: 'মার্চ ২০২৪', downloadUrl: '#' },
];

export const EVENTS: Event[] = [
  { id: 1, title: 'কর্মী সম্মেলন', date: '১৫ অক্টোবর ২০২৪', time: 'সকাল ১০:০০', location: 'কেন্দ্রীয় অডিটোরিয়াম, ঢাকা' },
  { id: 2, title: 'সুধী সমাবেশ', date: '২০ অক্টোবর ২০২৪', time: 'বিকেল ৩:০০', location: 'শিল্পকলা একাডেমি, চট্টগ্রাম' },
  { id: 3, title: 'সীরাত মাহফিল', date: '২৫ অক্টোবর ২০২৪', time: 'সন্ধ্যা ৭:০০', location: 'জাতীয় ঈদগাহ ময়দান' },
];