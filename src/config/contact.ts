export interface PaymentAccount {
  provider: string;
  accountTitle: string;
  accountNumber: string;
  iban?: string;
  note?: string;
}

export const CONTACT_CONFIG = {
  brandName: "Web World Studio",
  shortMark: "WWS",
  domain: "https://www.webworldstudio.com",
  displayDomain: "www.webworldstudio.com",
  email: "wws.webworldstudio@gmail.com",
  phoneDisplay: "+92 316 5384848",
  phoneRaw: "+923165384848",
  whatsappUrl: "https://wa.me/923165384848",
  address: {
    street: "Street No. 53, Muslim Abad, Askari Chowk",
    city: "Wah Cantt",
    region: "Islamabad / Punjab",
    country: "Pakistan",
    full: "Street No. 53, Muslim Abad, Askari Chowk, Wah Cantt, Islamabad / Punjab, Pakistan",
  },
  hours: {
    remote: "24/7 Remote Worldwide Support",
    physical: "12:00 PM – 12:00 AM PKT (Physical Studio Meetings)",
  },
  markets: {
    pakistan: ["Wah Cantt", "Islamabad", "Karachi", "Lahore"],
    middleEast: ["UAE", "KSA", "Oman"],
    international: ["USA", "UK", "Germany", "China", "Canada"],
    summary: "Pakistan • UAE • KSA • Oman • USA • UK • Germany • China • Canada",
  },
  socials: [
    {
      label: "LinkedIn",
      href: "https://www.linkedin.com/in/webworld-studio-879892458/",
    },
    {
      label: "Instagram",
      href: "https://www.instagram.com/webworldstudio_/",
    },
    {
      label: "X",
      href: "https://x.com/webworldstudi0",
    },
    {
      label: "Facebook",
      href: "https://www.facebook.com/profile.php?id=61591289857488",
    },
    {
      label: "GitHub",
      href: "https://github.com/wwswebworldstudio-rgb",
    },
  ],
  payments: {
    milestonePolicy: "50% Advance / 50% On Delivery Milestone Structure",
    internationalRails: ["Bank Transfer / IBAN", "Wise", "Payoneer"],
    localAccounts: [
      {
        provider: "JazzCash",
        accountTitle: "Abdulrehman",
        accountNumber: "03165384848",
        iban: "PK03JCMA0406923165384848",
      },
      {
        provider: "JS Bank",
        accountTitle: "Abdur Rehman",
        accountNumber: "03165384848",
      },
      {
        provider: "Zindigi by JS",
        accountTitle: "Abdur Rehman",
        accountNumber: "03165384848",
        iban: "PK04JSBL9999903165384848",
      },
    ] satisfies PaymentAccount[],
  },
} as const;

