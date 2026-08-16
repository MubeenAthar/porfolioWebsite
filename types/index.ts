export type NavLink = {
  title: string;
  href: string;
};

export type SiteConfig = {
  name: string;
  description: string;
  url: string;
  author: {
    name: string;
    email: string;
  };
};

export type SectionProps = {
  id?: string;
  className?: string;
};

export type WithChildren = {
  children: React.ReactNode;
};
