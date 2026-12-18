"use client";

import { useEffect, useState } from "react";
import { sitePath } from "./site-path";

type Post = { id: string; title: string; date: string; body: string; kind: "blog" | "newsletter" };
const feed = "https://sneak-idx-member.bonitaspringsrealtors.workers.dev/published-posts";

function PostList({ posts }: { posts: Post[] }) {
  return posts.map(post => (
    <article key={post.id}>
      <time dateTime={post.date}>{new Date(post.date + "T12:00:00").toLocaleDateString("en-US", {
        month: "long", year: "numeric", day: post.kind === "blog" ? "numeric" : undefined,
      })}</time>
      <div>
        <h2><a href={sitePath("/my-blog?post=" + encodeURIComponent(post.id))}>{post.title} →</a></h2>
        <p>{post.body.length > 180 ? post.body.slice(0, 180) + "…" : post.body}</p>
      </div>
    </article>
  ));
}

export function PublishedPosts() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [selected, setSelected] = useState("");
  const [error, setError] = useState(false);
  useEffect(() => {
    const id = new URLSearchParams(location.search).get("post");
    fetch(feed).then(response => {
      if (!response.ok) throw new Error();
      return response.json();
    }).then(data => {
      setPosts(data);
      setSelected(id || "");
    }).catch(() => setError(true));
  }, []);
  if (error) return <p role="status">Recent posts are temporarily unavailable. Please refresh to try again.</p>;
  if (selected) {
    const post = posts.find(item => item.id === selected);
    return <article className="published-article">
      <a href={sitePath("/my-blog")}>← All posts</a>
      {post ? <>
        <h2>{post.title}</h2>
        <time dateTime={post.date}>{post.date}</time>
        <p style={{whiteSpace:"pre-wrap", overflowWrap:"anywhere"}}>{post.body}</p>
      </> : <p>This post is no longer available.</p>}
    </article>;
  }
  return (["newsletter", "blog"] as const).map(kind => {
    const items = posts.filter(post => post.kind === kind);
    return items.length ? <section key={kind}>
      <h2>{kind === "newsletter" ? "Monthly newsletters" : "Latest blog posts"}</h2>
      <div className="newsletter-archive"><PostList posts={items} /></div>
    </section> : null;
  });
}
