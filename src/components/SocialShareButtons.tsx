"use client";

import { SharePage } from "@/components/SharePage";

type SocialShareButtonsProps = {
  title: string;
  path: string;
};

export function SocialShareButtons({ title, path }: SocialShareButtonsProps) {
  function trackShare() {
    try {
      const slug = path.split("/").filter(Boolean).pop() || "article";
      const key = `chaman-article-shares-${slug}`;
      const count = Number(window.localStorage.getItem(key) || "0") + 1;
      window.localStorage.setItem(key, String(count));
      window.dispatchEvent(new Event("chaman-article-share"));
    } catch {
      // Visitors can still share when browser storage is disabled.
    }
  }

  return (
    <SharePage title={title} path={path} label="Share this publication" whatsapp onShare={trackShare} />
  );
}
