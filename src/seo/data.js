// Shared SEO data for the official HasiiMusicBot website.
// Plain JS (no JSX) so both the React app (FAQ section) and the build
// plugin in scripts/seo-plugin.js can import it.

export const SITE_URL = "https://hasiimusic.hasindunagolla.live";

// The creator. The @id matches the Person on www.hasindunagolla.live so
// search engines can tell both sites describe the same person.
export const CREATOR = {
  id: "https://www.hasindunagolla.live/#person",
  name: "Hasindu Nagolla",
  alternateNames: ["Hasindu Lakshan", "Hasindu Lakshan Nagolla"],
  url: "https://www.hasindunagolla.live/",
  projectPage: "https://www.hasindunagolla.live/hasiimusicbot",
  sameAs: [
    "https://github.com/hazindu",
    "https://www.linkedin.com/in/hasindu-nagolla/",
    "https://x.com/hasindunagolla",
    "https://dev.to/hasindu-nagolla",
    "https://t.me/Hasindu_Lakshan",
  ],
};

export const LINKS = {
  bot: "https://t.me/HasiMusicBot",
  botHandle: "@HasiMusicBot",
  addToGroup: "https://t.me/HasiMusicBot?startgroup=true",
  github: "https://github.com/hazindu/HasiiMusicBot",
  license: "https://github.com/hazindu/HasiiMusicBot/blob/main/LICENSE",
  channel: "https://t.me/hasiimusic",
  support: "https://t.me/TheInfinityAI",
};

export const SEO = {
  name: "HasiiMusicBot",
  alternateNames: ["Hasii Music", "Hasii Music Bot", "HasiiMusic", "˹ʜᴀꜱɪɪ ꭙ ᴍᴜꜱɪᴄ˼"],
  title: "HasiiMusicBot – Free Telegram Music Bot by Hasindu Nagolla",
  description:
    "HasiiMusicBot (Hasii Music) is a free, open-source Telegram music bot created by Hasindu Nagolla. " +
    "Stream YouTube, Spotify and live radio in group voice chats.",
  summary:
    "HasiiMusicBot (Hasii Music) is a free, open-source Telegram music bot created and maintained by Hasindu Nagolla. " +
    "It streams high-quality audio into Telegram group voice chats from YouTube, Spotify and 70+ live radio stations, " +
    "with smart queue management, admin controls and multi-language support.",
  image: "/og-image.png",
  imageAlt: "HasiiMusicBot – free, open-source Telegram music bot created by Hasindu Nagolla",
  released: "2025-09-13",
  features: [
    "High-quality audio streaming in Telegram voice chats",
    "YouTube playback from links and search",
    "Spotify track, playlist and album links",
    "70+ live Sri Lankan radio stations",
    "Smart queue management",
    "Admin-only playback controls",
    "Multi-language support",
  ],
};

// `link` is shown under the answer on the page; JSON-LD uses only q and a.
export const FAQ = [
  {
    q: "Who created HasiiMusicBot?",
    a: "HasiiMusicBot (Hasii Music) was created and is maintained by Hasindu Nagolla, a software engineer from Sri Lanka. " +
      "It was first published on GitHub in September 2025, and the project license reads \"Copyright (C) 2025-2026 Hasindu Nagolla\".",
    link: { href: CREATOR.projectPage, label: "About the developer", rel: "author" },
  },
  {
    q: "Is HasiiMusicBot free?",
    a: "Yes. HasiiMusicBot is free to use, and its full source code is open source under the GNU GPL v3.0 license.",
  },
  {
    q: "How do I add HasiiMusicBot to my Telegram group?",
    a: `Open ${LINKS.botHandle} on Telegram and add it to your group, start a voice chat, then send /play followed by a song name or a YouTube or Spotify link.`,
  },
  {
    q: "Where is the official source code?",
    a: "The official repository is github.com/hazindu/HasiiMusicBot. Other repositories with the same code are forks or copies of it.",
    link: { href: LINKS.github, label: "Official repository" },
  },
  {
    q: "Can I host my own copy of HasiiMusicBot?",
    a: "Yes. Clone the official repository and deploy it with Python or Docker. The GPL v3.0 license requires you to keep the original copyright notice and license.",
  },
  {
    q: "Where can I get help?",
    a: "Join the HasiiMusicBot support group on Telegram, or read the documentation in the GitHub repository.",
    link: { href: LINKS.support, label: "Support group" },
  },
];

const softwareId = `${SITE_URL}/#software`;
const websiteId = `${SITE_URL}/#website`;
const abs = (p) => (p.startsWith("http") ? p : `${SITE_URL}${p}`);

export function jsonLd() {
  const person = { "@id": CREATOR.id };
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Person",
        "@id": CREATOR.id,
        name: CREATOR.name,
        alternateName: CREATOR.alternateNames,
        url: CREATOR.url,
        sameAs: CREATOR.sameAs,
      },
      {
        "@type": "WebSite",
        "@id": websiteId,
        url: `${SITE_URL}/`,
        name: SEO.name,
        alternateName: SEO.alternateNames,
        inLanguage: "en",
        creator: person,
        publisher: person,
        about: { "@id": softwareId },
      },
      {
        "@type": "SoftwareApplication",
        "@id": softwareId,
        name: SEO.name,
        alternateName: SEO.alternateNames,
        description: SEO.summary,
        url: `${SITE_URL}/`,
        image: abs(SEO.image),
        applicationCategory: "MultimediaApplication",
        applicationSubCategory: "Telegram music bot",
        operatingSystem: "Telegram",
        installUrl: LINKS.addToGroup,
        datePublished: SEO.released,
        author: person,
        creator: person,
        copyrightHolder: person,
        copyrightYear: 2025,
        license: "https://www.gnu.org/licenses/gpl-3.0.html",
        offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
        featureList: SEO.features,
        sameAs: [LINKS.github, LINKS.bot, CREATOR.projectPage],
      },
      {
        "@type": "SoftwareSourceCode",
        name: `${SEO.name} source code`,
        codeRepository: LINKS.github,
        programmingLanguage: "Python",
        license: "https://www.gnu.org/licenses/gpl-3.0.html",
        dateCreated: SEO.released,
        author: person,
        targetProduct: { "@id": softwareId },
      },
      {
        "@type": "WebPage",
        "@id": `${SITE_URL}/#webpage`,
        url: `${SITE_URL}/`,
        name: SEO.title,
        description: SEO.description,
        isPartOf: { "@id": websiteId },
        about: { "@id": softwareId },
        mainEntity: { "@id": softwareId },
        author: person,
        primaryImageOfPage: abs(SEO.image),
      },
      {
        "@type": "FAQPage",
        "@id": `${SITE_URL}/#faq`,
        mainEntity: FAQ.map(({ q, a }) => ({
          "@type": "Question",
          name: q,
          acceptedAnswer: { "@type": "Answer", text: a },
        })),
      },
    ],
  };
}
