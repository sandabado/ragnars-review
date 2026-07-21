import Link from "next/link";
import { getEditorialArticles } from "@/lib/editorial/articles";

export const metadata = { title: "Newsroom" };

export default async function DashboardPage() {
  const articles = await getEditorialArticles();
  const published = articles.filter((article) => article.status === "published").length;
  const review = articles.filter((article) => article.status === "in_review").length;
  const drafts = articles.filter((article) => article.status === "draft").length;

  return (
    <div className="studio-page">
      <header className="studio-page-header">
        <div><p className="eyebrow">Newsroom / Overview</p><h1>The editorial desk</h1></div>
        <Link className="studio-primary-action" href="/dashboard/articles/new">New article <span>＋</span></Link>
      </header>

      <section className="studio-metrics" aria-label="Editorial status">
        <article><span>01</span><strong>{articles.length}</strong><p>Total dossiers</p><em>Across all desks</em></article>
        <article><span>02</span><strong>{drafts}</strong><p>Active drafts</p><em>Still taking form</em></article>
        <article><span>03</span><strong>{review}</strong><p>In review</p><em>Awaiting judgment</em></article>
        <article><span>04</span><strong>{published}</strong><p>Published</p><em>On the public record</em></article>
      </section>

      <section className="studio-panel">
        <div className="studio-panel-heading"><div><p className="eyebrow">Current issue</p><h2>Work moving through the field</h2></div><Link href="/dashboard/articles">Open the ledger →</Link></div>
        <div className="studio-queue">
          {articles.slice(0, 5).map((article, index) => (
            <Link href={`/dashboard/articles/${article.id}/edit`} key={article.id}>
              <span>{String(index + 1).padStart(2, "0")}</span>
              <div><small>{article.authorName} · {article.column.replaceAll("_", " ")}</small><strong>{article.title}</strong></div>
              <em data-status={article.status}>{article.status.replaceAll("_", " ")}</em>
              <i aria-hidden="true">↗</i>
            </Link>
          ))}
        </div>
      </section>

      <section className="studio-briefing">
        <div><p className="eyebrow">Operating principle</p><h2>The machine drafts. The editor decides.</h2></div>
        <p>The Voice Engine can retrieve house style, shape language, and test a verdict. It cannot publish, schedule, or approve its own output.</p>
        <Link href="/dashboard/voice-engine">Enter the Voice Engine →</Link>
      </section>
    </div>
  );
}
