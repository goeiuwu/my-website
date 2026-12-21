import { getPermalink } from './utils/permalinks';

export const headerData = {
  links: [
    {
      text: 'Products',
      href: '/#products',
    },
    {
      text: 'Why Us',
      href: '/#features',
    },
    {
      text: 'How to Order',
      href: '/#process',
    },
    {
      text: 'FAQ',
      href: '/#faq',
    },
    {
      text: 'Contact',
      href: getPermalink('/contact'),
    },
    {
      text: '🌐 Language',
      links: [
        {
          text: 'English',
          href: '/',
        },
        {
          text: '日本語',
          href: '/ja',
        },
        /* {
          text: '繁體中文',
          href: '/zh',
        }, */
      ],
    },
  ],
  actions: [
    {
      text: 'Get Price List',
      href: '/#inquiry',
    },
  ],
};

export const footerData = {
  links: [
    {
      title: 'Wholesale Supply',
      links: [
        { text: 'DIY Book Nooks (300+ SKUs)', href: '/#products' },
        { text: 'Miniature Houses & 3D Puzzles', href: '/#products' },
        { text: '1-Carton Mixed Trial MOQ', href: '/#inquiry' },
        { text: 'Neutral Retail Packaging', href: '/#features' },
      ],
    },
    {
      title: 'Company & Terms',
      links: [
        { text: 'Why Kanso Goods', href: '/#features' },
        { text: 'EXW & FOB Shipping FAQ', href: '/#faq' },
        { text: 'Contact & Company Info', href: getPermalink('/contact') },
      ],
    },
  ],
  secondaryLinks: [
    { text: 'Terms', href: getPermalink('/terms') },
    { text: 'Privacy Policy', href: getPermalink('/privacy') },
  ],
  socialLinks: [
    { ariaLabel: 'Facebook', icon: 'tabler:brand-facebook', href: 'https://www.facebook.com/kansogoods' },
    { ariaLabel: 'Instagram', icon: 'tabler:brand-instagram', href: 'https://www.instagram.com/kansogoods_/' },
    { ariaLabel: 'Email', icon: 'tabler:mail', href: 'mailto:wing@kansogoods.com' },
  ],
  footNote:
