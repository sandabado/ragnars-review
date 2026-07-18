import type { Metadata } from "next";
import Link from "next/link";
import { ArchiveList, PageIntro } from "../components";
import { articles } from "../data";

export const metadata: Metadata = { title: "Reviews", description: "Music, film, book, and cultural criticism from Ragnar’s Review." };

export default function ReviewsPage() {
  return (
    <main id="main">
      <PageIntro eyebrow="The complete record" title="Reviews" description="Criticism without the courtesy blur. Every work is read for craft, consequence, and what remains after the campaign ends." />
      <nav className="archive-filter shell" aria-label="Review categories"><Link href="/reviews">All</Link><Link href="/reviews/music">Music</Link><Link href="/reviews/film">Film</Link><Link href="/reviews/books">Books</Link><Link href="/reviews/culture">Culture</Link></nav>
      <ArchiveList items={articles} label="Review archive" showRead />
    </main>
  );
}
