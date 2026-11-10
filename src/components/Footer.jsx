import { Github, MessageCircle, ExternalLink } from "lucide-react";
import Logo from "./Logo";
import { CREATOR } from "../seo/data";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  const links = {
    product: [
      { name: "Features", href: "#features" },
      { name: "Commands", href: "#commands" },
      {
        name: "Documentation",
        href: "https://github.com/hazindu/HasiiMusicBot#readme",
      },
    ],
    community: [
      { name: "Telegram Channel", href: "https://t.me/hasiimusic" },
      { name: "Support Group", href: "https://t.me/TheInfinityAI" },
      {
        name: "Contribute",
        href: "https://github.com/hazindu/HasiiMusicBot/pulls",
      },
    ],
    resources: [
      {
        name: "GitHub Repo",
        href: "https://github.com/hazindu/HasiiMusicBot",
      },
      {
        name: "License (GPL V3)",
        href: "https://github.com/hazindu/HasiiMusicBot/blob/main/LICENSE",
      },
      {
        name: "Project Structure",
        href: "https://github.com/hazindu/HasiiMusicBot/blob/main/Structure.md",
      },
    ],
  };

  return (
    <footer className="relative z-10 bg-white dark:bg-brand-dark border-t border-brand-border dark:border-brand-border-dark mt-20">
      {/* Huge Pre-Footer CTA */}
      <div className="py-24 text-center">
        <h2 className="text-3xl font-bold text-brand-dark dark:text-white mb-4">
          How can we help?
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mb-8 max-w-md mx-auto">
          Let's have a quick chat or connect with us instantly to set up your
          Telegram community.
        </p>
        <a
          href="https://t.me/HasiMusicBot?startgroup=true"
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-8 py-3.5 rounded-sm font-semibold text-white dark:text-brand-dark bg-brand-dark dark:bg-brand-primary hover:bg-slate-800 dark:hover:bg-brand-primary/90 active:scale-[0.98] transition-all duration-200"
        >
          Get in touch
        </a>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12 border-t border-brand-border dark:border-brand-border-dark">
        {/* Main Footer Content */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home">
              <Logo className="h-11 w-auto" />
            </a>
            <p className="text-gray-500 dark:text-gray-400 text-sm mb-4">
              Advanced Telegram music streaming bot with studio-quality audio
              and powerful features.
            </p>
            <div className="flex gap-4">
              <a
                href="https://github.com/hazindu/HasiiMusicBot"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 dark:bg-gray-800 hover:text-brand-primary transition-colors"
              >
                <Github className="w-5 h-5" />
              </a>
              <a
                href="https://t.me/TheInfinityAI"
                target="_blank"
                rel="noopener noreferrer"
                className="p-2 rounded-lg text-gray-500 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700 dark:bg-gray-800 hover:text-brand-primary transition-colors"
              >
                <MessageCircle className="w-5 h-5" />
              </a>
            </div>
          </div>

          {/* Product Links */}
          <div>
            <h3 className="text-brand-dark dark:text-white font-semibold mb-4">
              Product
            </h3>
            <ul className="space-y-2">
              {links.product.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target={link.href.startsWith("http") ? "_blank" : undefined}
                    rel={
                      link.href.startsWith("http")
                        ? "noopener noreferrer"
                        : undefined
                    }
                    className="text-gray-500 dark:text-gray-400 hover:text-brand-primary transition-colors text-sm flex items-center gap-1"
                  >
                    {link.name}
                    {link.href.startsWith("http") && (
                      <ExternalLink className="w-3 h-3" />
                    )}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Community Links */}
          <div>
            <h3 className="text-brand-dark dark:text-white font-semibold mb-4">
              Community
            </h3>
            <ul className="space-y-2">
              {links.community.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 dark:text-gray-400 hover:text-brand-primary transition-colors text-sm flex items-center gap-1"
                  >
                    {link.name}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Resources Links */}
          <div>
            <h3 className="text-brand-dark dark:text-white font-semibold mb-4">
              Resources
            </h3>
            <ul className="space-y-2">
              {links.resources.map((link) => (
                <li key={link.name}>
                  <a
                    href={link.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="text-gray-500 dark:text-gray-400 hover:text-brand-primary transition-colors text-sm flex items-center gap-1"
                  >
                    {link.name}
                    <ExternalLink className="w-3 h-3" />
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 mt-12 border-t border-brand-border dark:border-brand-border-dark">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <p className="text-gray-500 dark:text-gray-400 text-sm text-center md:text-left">
              © 2025–{currentYear} HasiiMusicBot. All rights reserved. Created
              and maintained by{" "}
              <a
                href={CREATOR.projectPage}
                target="_blank"
                rel="author noopener"
                className="text-brand-primary font-medium hover:text-brand-secondary transition-colors"
              >
                {CREATOR.name}
              </a>
              .
            </p>
            <div className="flex items-center gap-6 text-sm text-gray-500 dark:text-gray-400"></div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
