import type { ReactNode } from "react";

function safeUrl(value: string) {
  return /^(https?:\/\/|\/)/i.test(value) ? value : "";
}

function videoEmbed(url: string) {
  try {
    const parsed = new URL(url);
    if (parsed.hostname === "youtu.be") return `https://www.youtube.com/embed/${parsed.pathname.slice(1)}`;
    if (parsed.hostname.endsWith("youtube.com")) {
      const id = parsed.searchParams.get("v") ?? parsed.pathname.split("/").filter(Boolean).pop();
      return id ? `https://www.youtube.com/embed/${id}` : "";
    }
    if (parsed.hostname.endsWith("vimeo.com")) {
      const id = parsed.pathname.split("/").filter(Boolean).pop();
      return id ? `https://player.vimeo.com/video/${id}` : "";
    }
  } catch {}
  return "";
}

function inline(text: string): ReactNode[] {
  const parts = text.split(/(\*\*[^*]+\*\*|`[^`]+`|\[[^\]]+\]\([^)]+\))/g);
  return parts.map((part, index) => {
    if (part.startsWith("**") && part.endsWith("**")) return <strong key={index}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("`") && part.endsWith("`")) return <code key={index}>{part.slice(1, -1)}</code>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (link) return <a key={index} href={link[2]}>{link[1]}</a>;
    return part;
  });
}

export function Markdown({ source }: { source: string }) {
  const blocks = source.trim().split(/\n\s*\n/);
  return (
    <div className="prose">
      {blocks.map((block, index) => {
        const image = block.match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
        if (image) {
          const src = safeUrl(image[2]);
          return src ? <figure className="prose-media" key={index}><img src={src} alt={image[1]} loading="lazy" />{image[1] && <figcaption>{image[1]}</figcaption>}</figure> : null;
        }
        const video = block.match(/^@\[([^\]]*)\]\(([^)]+)\)$/);
        if (video) {
          const src = safeUrl(video[2]);
          const embed = src ? videoEmbed(src) : "";
          if (embed) return <figure className="prose-media" key={index}><div className="video-frame"><iframe src={embed} title={video[1] || "Embedded video"} loading="lazy" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture" allowFullScreen /></div>{video[1] && <figcaption>{video[1]}</figcaption>}</figure>;
          if (src && /\.(mp4|webm|ogg)(\?.*)?$/i.test(src)) return <figure className="prose-media" key={index}><video src={src} controls preload="metadata">Your browser does not support embedded video.</video>{video[1] && <figcaption>{video[1]}</figcaption>}</figure>;
          return null;
        }
        if (block.startsWith("## ")) return <h2 key={index}>{inline(block.slice(3))}</h2>;
        if (block.startsWith("> ")) return <blockquote key={index}>{inline(block.slice(2))}</blockquote>;
        if (block.split("\n").every((line) => line.startsWith("- "))) {
          return <ul key={index}>{block.split("\n").map((line) => <li key={line}>{inline(line.slice(2))}</li>)}</ul>;
        }
        return <p key={index}>{inline(block.replace(/\n/g, " "))}</p>;
      })}
    </div>
  );
}
