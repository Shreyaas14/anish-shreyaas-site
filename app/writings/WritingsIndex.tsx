"use client";

import { useMemo, useState } from "react";
import type { Author, Post, WritingKind } from "../lib/content";

type Filter = "All" | Author | WritingKind;

export function WritingsIndex({ posts }: { posts: Post[] }) {
  const [filter, setFilter] = useState<Filter>("All");
  const filters: Filter[] = ["All", "Both", "Shreyaas", "Anish", "Launch", "Entry"];
  const visible = useMemo(() => posts.filter((post) => filter === "All" || post.author === filter || post.kind === filter), [filter, posts]);

  return (
    <>
      <div className="filters" aria-label="Filter writings">
        {filters.map((item) => (
          <button key={item} className={filter === item ? "active" : ""} onClick={() => setFilter(item)} aria-pressed={filter === item}>
            {item}
          </button>
        ))}
      </div>
      <div className="archive" aria-live="polite">
        {visible.map((post) => (
          <a className="archive-row" href={`/writings/${post.slug}`} key={post.slug}>
            <span className="archive-title">{post.title}</span>
            <span className="archive-author">{post.author}</span>
            <span className="archive-kind">{post.kind}</span>
            <span className="archive-date">{post.date}</span>
          </a>
        ))}
      </div>
    </>
  );
}
