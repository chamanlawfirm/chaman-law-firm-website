"use client";

import { usePathname } from "next/navigation";
import { useId, useState, useSyncExternalStore } from "react";
import styles from "./share-page.module.css";

const siteOrigin = "https://chamanlawfirm.com";
const youtubeChannel = "https://www.youtube.com/@chamanlawfirm";

const directPlatforms = ["LinkedIn", "Facebook"] as const;
const manualPlatforms = ["Instagram", "YouTube", "TikTok"] as const;
type ManualPlatform = (typeof manualPlatforms)[number];
type Platform = (typeof directPlatforms)[number] | ManualPlatform;

const destinations: Record<ManualPlatform, string> = {
  Instagram: "https://www.instagram.com/",
  YouTube: youtubeChannel,
  TikTok: "https://www.tiktok.com/",
};

const labels = {
  en: {
    page: "Share this page",
    copy: "Copy link",
    copied: "Link copied",
    manualCopy: "Select and copy the page link.",
    share: "Share on",
    more: "More sharing options",
    open: "Open",
    channel: "Open our YouTube channel",
    help: {
      Instagram: "Copy this link to share in a direct message or add it to an Instagram Story with the Link sticker.",
      YouTube: "Copy this link for a post on your own YouTube channel. You can also visit our channel.",
      TikTok: "Copy this link to share in a message or add it to your profile if your account supports website links.",
    },
  },
  fr: {
    page: "Partager cette page",
    copy: "Copier le lien",
    copied: "Lien copié",
    manualCopy: "Sélectionnez et copiez le lien de la page.",
    share: "Partager sur",
    more: "Autres options de partage",
    open: "Ouvrir",
    channel: "Ouvrir notre chaîne YouTube",
    help: {
      Instagram: "Copiez ce lien pour l’envoyer en message privé ou l’ajouter à une story Instagram avec le sticker Lien.",
      YouTube: "Copiez ce lien pour le partager dans une publication sur votre propre chaîne. Vous pouvez aussi visiter notre chaîne.",
      TikTok: "Copiez ce lien pour l’envoyer en message ou l’ajouter à votre profil si votre compte prend en charge les liens web.",
    },
  },
};

const logoPaths: Record<Platform, string> = {
  LinkedIn: "M20.45 20.45h-3.56v-5.57c0-1.33-.03-3.04-1.85-3.04-1.85 0-2.14 1.45-2.14 2.94v5.67H9.34V9h3.42v1.56h.05a3.75 3.75 0 0 1 3.37-1.85c3.6 0 4.27 2.37 4.27 5.45v6.29zM5.32 7.43a2.06 2.06 0 1 1 0-4.12 2.06 2.06 0 0 1 0 4.12zM7.1 20.45H3.54V9H7.1v11.45zM22.23 0H1.77A1.75 1.75 0 0 0 0 1.73v20.54C0 23.22.79 24 1.77 24h20.46A1.75 1.75 0 0 0 24 22.27V1.73C24 .78 23.21 0 22.23 0z",
  Facebook: "M24 12.073C24 5.405 18.627 0 12 0S0 5.405 0 12.073C0 18.1 4.388 23.094 10.125 24v-8.437H7.078v-3.49h3.047v-2.66c0-3.025 1.792-4.697 4.533-4.697 1.313 0 2.686.236 2.686.236v2.971h-1.513c-1.49 0-1.956.931-1.956 1.887v2.263h3.328l-.532 3.49h-2.796V24C19.612 23.094 24 18.1 24 12.073z",
  Instagram: "M12 2.16c3.2 0 3.58.01 4.85.07 3.25.15 4.77 1.69 4.92 4.92.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.15 3.23-1.66 4.77-4.92 4.92-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-3.25-.15-4.77-1.69-4.92-4.92-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.15-3.24 1.67-4.77 4.92-4.92 1.27-.06 1.65-.07 4.85-.07zM12 0C8.74 0 8.33.01 7.05.07 2.69.27.27 2.69.07 7.05.01 8.33 0 8.74 0 12s.01 3.67.07 4.95c.2 4.36 2.62 6.78 6.98 6.98C8.33 23.99 8.74 24 12 24s3.67-.01 4.95-.07c4.36-.2 6.78-2.62 6.98-6.98.06-1.28.07-1.69.07-4.95s-.01-3.67-.07-4.95c-.2-4.36-2.62-6.78-6.98-6.98C15.67.01 15.26 0 12 0zm0 5.84a6.16 6.16 0 1 0 0 12.32 6.16 6.16 0 0 0 0-12.32zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.41-11.85a1.44 1.44 0 1 0 0 2.88 1.44 1.44 0 0 0 0-2.88z",
  YouTube: "M23.5 6.2a3 3 0 0 0-2.12-2.13C19.5 3.57 12 3.57 12 3.57s-7.5 0-9.38.5A3 3 0 0 0 .5 6.2C0 8.07 0 12 0 12s0 3.93.5 5.8a3 3 0 0 0 2.12 2.13c1.88.5 9.38.5 9.38.5s7.5 0 9.38-.5a3 3 0 0 0 2.12-2.13c.5-1.87.5-5.8.5-5.8s0-3.93-.5-5.8zM9.6 15.6V8.4l6.24 3.6-6.24 3.6z",
  TikTok: "M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.9 2.9 0 1 1-2-2.76V9.4a6.35 6.35 0 1 0 5.45 6.27V8.74A8.27 8.27 0 0 0 20.64 10V6.79c-.35 0-.71-.03-1.05-.1z",
};

function PlatformLogo({ platform }: { platform: Platform }) {
  return (
    <svg viewBox="0 0 24 24" width="17" height="17" aria-hidden="true" focusable="false" fill="currentColor" className={styles[platform.toLowerCase()]}>
      <path d={logoPaths[platform]} />
    </svg>
  );
}

const subscribe = () => () => {};
const supportsDeviceShare = () => typeof navigator.share === "function";
const noDeviceShare = () => false;

type SharePageProps = {
  title?: string;
  path?: string;
  label?: string;
  locale?: "en" | "fr";
  hiddenPaths?: readonly string[];
  inlineSections?: readonly string[];
  whatsapp?: boolean;
  onShare?: () => void;
};

export function SharePage({ hiddenPaths = [], inlineSections = [], ...props }: SharePageProps) {
  const pathname = usePathname();
  const path = props.path ?? pathname;
  if (!path || hiddenPaths.some((prefix) => path === prefix || path.startsWith(prefix + "/"))) {
    return null;
  }
  if (inlineSections.some((prefix) => path.startsWith(prefix + "/") && path !== prefix + "/")) {
    return null;
  }

  const url = new URL(siteOrigin);
  url.pathname = path;

  return <ShareControls key={url.href} {...props} url={url.href} />;
}

function ShareControls({
  url, title, label, locale = "en", whatsapp, onShare,
}: Omit<SharePageProps, "path" | "hiddenPaths" | "inlineSections"> & { url: string }) {
  const copy = labels[locale];
  const heading = label ?? copy.page;
  const id = useId();
  const [platform, setPlatform] = useState<ManualPlatform | null>(null);
  const [status, setStatus] = useState("");
  const [showManualCopy, setShowManualCopy] = useState(false);
  const deviceShare = useSyncExternalStore(subscribe, supportsDeviceShare, noDeviceShare);
  const encodedUrl = encodeURIComponent(url);
  const directLinks = {
    LinkedIn: "https://www.linkedin.com/sharing/share-offsite/?url=" + encodedUrl,
    Facebook: "https://www.facebook.com/sharer/sharer.php?u=" + encodedUrl,
  };

  async function copyLink() {
    setStatus("");
    try {
      await navigator.clipboard.writeText(url);
      setShowManualCopy(false);
      setStatus(copy.copied);
    } catch {
      setShowManualCopy(true);
      setStatus(copy.manualCopy);
    }
  }

  async function shareOnDevice() {
    try {
      await navigator.share({ title: title ?? document.title, url });
      onShare?.();
    } catch (error) {
      if (!(error instanceof DOMException && error.name === "AbortError")) {
        await copyLink();
      }
    }
  }

  return (
    <div className={styles.root} role="group" aria-labelledby={id + "-title"}>
      <p className={styles.heading} id={id + "-title"}>{heading}</p>
      <div className={styles.actions}>
        {directPlatforms.map((name) => (
          <a key={name} href={directLinks[name]} target="_blank" rel="noopener noreferrer" aria-label={copy.share + " " + name} onClick={onShare}>
            <PlatformLogo platform={name} /> {name}
          </a>
        ))}
        {manualPlatforms.map((name) => (
          <button key={name} type="button" aria-expanded={platform === name} aria-controls={id + "-platform"} onClick={() => setPlatform(platform === name ? null : name)}>
            <PlatformLogo platform={name} /> {name}
          </button>
        ))}
        {whatsapp && (
          <a href={"https://wa.me/?text=" + encodeURIComponent(title ? title + " " + url : url)} target="_blank" rel="noopener noreferrer" aria-label={copy.share + " WhatsApp"} onClick={onShare}>
            WhatsApp
          </a>
        )}
        <button type="button" onClick={copyLink}>{copy.copy}</button>
        {deviceShare && <button type="button" onClick={shareOnDevice}>{copy.more}</button>}
      </div>
      <div className={styles.platform} id={id + "-platform"} hidden={!platform}>
        {platform && (
          <>
            <p>{copy.help[platform]}</p>
            <div className={styles.actions}>
              <button type="button" onClick={copyLink}>{copy.copy}</button>
              <a href={destinations[platform]} target="_blank" rel="noopener noreferrer">
                {platform === "YouTube" ? copy.channel : copy.open + " " + platform}
              </a>
            </div>
          </>
        )}
      </div>
      <span role="status" className={styles.status}>{status}</span>
      {showManualCopy && (
        <input className={styles.link} readOnly value={url} aria-label={copy.manualCopy} onFocus={(event) => event.currentTarget.select()} />
      )}
    </div>
  );
}
