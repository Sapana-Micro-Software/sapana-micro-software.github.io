import type {
  DeveloperListing,
  Leadership,
  ProductHighlight,
  SiteAssets,
} from "./types";

export const siteMeta = {
  title: "Sapana Micro Software",
  description:
    "Sapana Micro Software — production apps on Apple platforms and research engineering hubs.",
  canonicalUrl: "https://sapana-micro-software.github.io",
} as const;

export const siteAssets: SiteAssets = {
  logoUrl: "/sapana-logo.png",
  logoAlt:
    "Sapana Micro Software retro emblem with SMS cube, moon, and vintage computer",
};

export const leadership: Leadership = {
  chiefEngineer: {
    name: "Shyamal Suhana Chandra",
    role: "Chief Engineer (Manager)",
    profileUrl: "https://shyamalschandra.github.io/",
    portraitUrl: "/shyamal-chandra.png",
    portraitAlt: "Portrait of Shyamal Suhana Chandra, Chief Engineer (Manager)",
  },
};

export const appStoreDeveloper: DeveloperListing = {
  title: "Sapana Micro Software on the App Store",
  description:
    "Production apps for iPhone, iPad, Mac, Apple Watch, and more — crafted with attention to reliability and polish.",
  href: "https://apps.apple.com/us/developer/sapana-micro-software/id1704558752",
};

/** Featured App Store titles link to their product pages; web products use their hub URLs. */
export const productHighlights: ProductHighlight[] = [
  {
    title: "Chew-Track-I",
    tagline: "An AI-based chew tracker using computer vision and depth analysis.",
    href: "https://apps.apple.com/us/app/chew-track-i/id6813095078",
  },
  {
    title: "mini-Chew-Track-I",
    tagline:
      "Chewing paced by speech synthesis — a guided chew regimen for Apple Watch.",
    href: "https://apps.apple.com/us/app/mini-chew-track-i/id6839631054",
  },
  {
    title: "Rosary-Track-I",
    tagline: "A rosary app unlike any other.",
    href: "https://apps.apple.com/us/app/rosary-track-i/id6758733703",
  },
  {
    title: "Rosary-Track-I",
    tagline: "A rosary app unlike any other — for Google(TM) Android(TM).",
    href: "https://play.google.com/store/apps/details?id=com.sapanamicro.rosary_track_i",
  },
  {
    title: "mini-Rosary-Track-I",
    tagline: "Smallest form-factor rosary for Apple Watch.",
    href: "https://apps.apple.com/us/app/mini-rosary-track-i/id6814255250?platform=watch",
  },
  {
    title: "SMS-Water-Track-I",
    tagline: "A customizable gardening timer for Apple Watch.",
    href: "https://apps.apple.com/us/app/sms-water-track-i/id6475321963?platform=watch",
  },
  {
    title: "Prayer-Track",
    tagline: "A customizable rosary app for Mac.",
    href: "https://apps.apple.com/us/app/prayer-track/id6478422558?mt=12",
  },
  {
    title: "Flying-Game-I",
    tagline: "A 2D flying conquest for Mac — 100 levels of starship laser combat.",
    href: "https://apps.apple.com/us/app/flying-game-i/id6794738400?mt=12",
  },
  {
    title: "Golfing-Game-I",
    tagline: "A golfing excursion — 100 courses with weather, clubs, and Game Center.",
    href: "https://apps.apple.com/app/golfing-game-i/id6831314592",
  },
  {
    title: "Paper Highlighter",
    tagline:
      "Turn any PDF into a narrated broadcast with synchronized neon highlighting.",
    kind: "web",
    href: "https://sapana-micro-software.github.io/paper-highlighter/",
  },
  {
    title: "Concentric Vector Chord",
    tagline:
      "A kernelized vector distributed hash table that preserves semantic locality across Euclidean and kernel-defined embedding spaces—without a centralized vector index.",
    kind: "web",
    href: "https://sapana-micro-software.github.io/concentric_vector_chord/",
  },
  {
    title: "Menu Bar VPN",
    tagline:
      "Industrial macOS WireGuard VPN — menu bar control, Tor onion routing, and binary-only Homebrew distribution.",
    kind: "web",
    href: "https://shyamalschandra.github.io/menu-bar-vpn/",
  },
  {
    title: "DNS Server MOS",
    tagline: "macOS menu bar DNS server.",
    kind: "web",
    href: "https://shyamalschandra.github.io/dns-server-mos/",
  },
  {
    title: "ALU GUBI CLI",
    tagline:
      "Gamified Universal Basic Income CLI for governments and NGOs — encrypted binaries implementing the public ALU GUBI charter.",
    kind: "web",
    href: "https://shyamalschandra.github.io/alu-gubi-cli/",
  },
];
