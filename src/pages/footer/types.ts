export interface FooterLinkItem {
  label: string;
  href: string;
}

export interface FooterSocialItem {
  iconClass: string;
  href: string;
}

export interface FooterContactDetails {
  email: string;
  phone: string;
  address: string[];
  hours: {
    text: string;
    subText?: string;
  };
}