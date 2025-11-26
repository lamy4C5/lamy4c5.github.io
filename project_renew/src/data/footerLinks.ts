/**
 * Footer links data for social links in the website footer.
 * Includes links to social platforms and contact methods.
 */

export interface FooterLink {
  name: string;
  url: string;
  icon: string;
  ariaLabel: string;
}

/**
 * Social links to be displayed in the footer.
 * Each link includes name, URL, icon reference, and aria label for accessibility.
 */
const footerLinks: FooterLink[] = [
  {
    name: 'GitHub',
    url: 'https://github.com/lamy4C5',
    icon: 'github',
    ariaLabel: 'Visit my GitHub profile'
  },
  {
    name: 'Bilibili',
    url: 'https://space.bilibili.com/382040666?spm_id_from=333.1007.0.0',
    icon: 'bilibili',
    ariaLabel: 'Visit my Bilibili channel'
  },
  {
    name: 'Steam',
    url: 'https://steamcommunity.com/profiles/76561198865404987/',
    icon: 'steam',
    ariaLabel: 'View my Steam profile'
  },
  {
    name: 'Email',
    url: 'mailto:yel20@mcmaster.ca',
    icon: 'email',
    ariaLabel: 'Send me an email'
  }
];

export default footerLinks; 