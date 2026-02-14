export interface Leader {
  id: number;
  name: string;
  title: string;
  image: string;
  bio: string;
}

export interface NewsItem {
  id: number;
  headline: string;
}

export interface Publication {
  id: number;
  title: string;
  category: string;
  date: string;
  downloadUrl: string;
}

export interface Event {
  id: number;
  title: string;
  date: string;
  time: string;
  location: string;
}

export interface NavItem {
  label: string;
  href: string;
  subItems?: { label: string; href: string }[];
}