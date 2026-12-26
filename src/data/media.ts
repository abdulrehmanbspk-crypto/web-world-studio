/**
 * Centralized, HTTP-200 verified media mix:
 * Half signature favorites from previous set + half classic architectural/night cinema.
 */
export const MEDIA = {
  hero: {
    image:
      "https://images.unsplash.com/photo-1449824913935-59a10b8d2000?auto=format&fit=crop&w=1800&q=85",
    video: "https://assets.mixkit.co/videos/49878/49878-720.mp4",
    alt: "Sweeping aerial night skyline representing global digital brands",
  },
  cinemaReels: [
    {
      id: "global-scale",
      index: "01",
      title: "Global Reach & Night Cinema",
      caption: "Serving Pakistan • UAE • KSA • Oman • USA • UK • Germany • China",
      image:
        "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=85",
      video: "https://assets.mixkit.co/videos/40654/40654-720.mp4",
    },
    {
      id: "studio-production",
      index: "02",
      title: "Studio & Commercial Craft",
      caption: "Directing creative systems built to stop scrolls and convert",
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
      video: "https://assets.mixkit.co/videos/44062/44062-720.mp4",
    },
    {
      id: "motion-architecture",
      index: "03",
      title: "Engineering & Motion Systems",
      caption: "Sub-second web platforms paired with server-side attribution",
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1800&q=85",
      video: "https://assets.mixkit.co/videos/31751/31751-720.mp4",
    },
  ],
  showreel: {
    image:
      "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1800&q=85",
    video: "https://assets.mixkit.co/videos/44062/44062-720.mp4",
    alt: "Web World Studio commercial production and agency reel",
  },
  capabilities: {
    mediaBuying: {
      image:
        "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1600&q=80",
      video: "https://assets.mixkit.co/videos/31029/31029-720.mp4",
      alt: "Performance media buying review and night campaign scaling",
    },
    webEngineering: {
      image:
        "https://images.unsplash.com/photo-1517694712202-14dd9538aa97?auto=format&fit=crop&w=1600&q=80",
      video: "https://assets.mixkit.co/videos/40653/40653-720.mp4",
      alt: "Software engineer building modern Next.js applications",
    },
    ecommerce: {
      image:
        "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1800&q=85",
      video: "https://assets.mixkit.co/videos/50598/50598-720.mp4",
      alt: "Architectural luxury space representing high-converting storefronts",
    },
    brandDesign: {
      image:
        "https://images.unsplash.com/photo-1511818966892-d7d671e672a2?auto=format&fit=crop&w=1800&q=85",
      video: "https://assets.mixkit.co/videos/44074/44074-720.mp4",
      alt: "Sculptural architectural minimalism and studio direction",
    },
    retention: {
      image:
        "https://images.unsplash.com/photo-1522071820081-009f0129c71c?auto=format&fit=crop&w=1600&q=80",
      video: "https://assets.mixkit.co/videos/42343/42343-720.mp4",
      alt: "Lifecycle operations and always-on global flow",
    },
  },
  insights: {
    conversionArchitecture: {
      image:
        "https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?auto=format&fit=crop&w=1600&q=80",
      alt: "Clean architectural glass building representing structural clarity",
    },
    edgeSpeed: {
      image:
        "https://images.unsplash.com/photo-1499951360447-b19be8fe80f5?auto=format&fit=crop&w=1800&q=85",
      alt: "Classic minimalist laptop workspace for web performance engineering",
    },
    mediaCreative: {
      image:
        "https://images.unsplash.com/photo-1479839672679-a46483c0e7c8?auto=format&fit=crop&w=1800&q=85",
      alt: "Monumental city architecture for cross-border growth strategy",
    },
  },
  studio: {
    banner: {
      image:
        "https://images.unsplash.com/photo-1497366216548-37526070297c?auto=format&fit=crop&w=1600&q=80",
      alt: "Minimalist architectural studio headquarters interior",
    },
    collaboration: {
      image:
        "https://images.unsplash.com/photo-1497366811353-6870744d04b2?auto=format&fit=crop&w=1600&q=80",
      alt: "Modern executive conference room for client strategy sessions",
    },
  },
} as const;
