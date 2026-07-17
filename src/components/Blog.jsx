import React, { useState } from "react";
import { X, ArrowRight } from "lucide-react";
import Reveal from "./Reveal.jsx";
import { BLOG_POSTS } from "../data.js";

export default function Blog() {
  const [openPost, setOpenPost] = useState(null);

  return (
    <section id="blog" className="section section-tint">
      <div className="container">
        <Reveal className="section-head">
          <span className="eyebrow eyebrow-dark">From the Blog</span>
          <h2>Fish talk, tips and stories</h2>
        </Reveal>

        <div className="blog-grid">
          {BLOG_POSTS.map((post, i) => (
            <Reveal key={post.slug} delay={i * 90}>
              <button
                type="button"
                className="blog-card"
                onClick={() => setOpenPost(post)}
              >
                <span className="blog-meta">{post.date} &middot; {post.readTime}</span>
                <h3>{post.title}</h3>
                <p>{post.excerpt}</p>
                <span className="blog-read-more">
                  Read more <ArrowRight size={14} />
                </span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      {openPost && (
        <div className="policy-overlay" onClick={() => setOpenPost(null)}>
          <div className="policy-card" onClick={(e) => e.stopPropagation()}>
            <button
              type="button"
              className="policy-close"
              aria-label="Close"
              onClick={() => setOpenPost(null)}
            >
              <X size={20} />
            </button>

            <span className="blog-meta">{openPost.date} &middot; {openPost.readTime}</span>
            <h2>{openPost.title}</h2>

            <div className="policy-body">
              {openPost.content.split("\n\n").map((para, i) => (
                <p key={i}>{para}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
