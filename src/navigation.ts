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
    '© 2026 Kanso Goods · Operated by <strong>SHENZHEN KANSO CREATIVE CO., LTD.</strong> (Futian District, Shenzhen, China) · Direct B2B: <a class="text-stone-800 hover:text-[#8B4513] underline" href="mailto:wing@kansogoods.com">wing@kansogoods.com</a> · General: <a class="text-stone-800 hover:text-[#8B4513] underline" href="mailto:info@kansogoods.com">info@kansogoods.com</a>',
};
