import type { Metadata } from "next";
import Link from "next/link";
import { PageIntro } from "../components";
import { articles } from "../data";

export const metadata: Metadata = { title: "Reviews", description: "Music, film, book, and cultural criticism from Ragnar’s Review." };

export default function ReviewsPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="The complete record" title="Reviews" description="Criticism without the courtesy blur. Every work is read for craft, consequence, and what remains after the campaign ends." />
      <nav className="archive-filter shell" aria-label="Review categories"><Link href="/reviews">All</Link><Link href="/reviews/music">Music</Link><Link href="/reviews/film">Film</Link><Link href="/reviews/books">Books</Link><Link href="/reviews/culture">Culture</Link></nav>
      <section className="archive shell" aria-label="Review archive">
        {articles.map((item, index) => (
          <article className="archive-item" key={item.title}>
            <span className="archive-index">{String(index + 1).padStart(2, "0")}</span>
            <div className="archive-copy">
              <p>{item.column} · {item.statusLabel}</p>
              <h2>{item.title}</h2>
              <span>{item.excerpt}</span>
            </div>
            <div className="archive-meta">
              <span>By {item.author}</span><span>{item.read}</span>
              <Link href={item.href} aria-label={`Open ${item.title}`}>↗</Link>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
