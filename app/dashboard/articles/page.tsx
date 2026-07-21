import Link from "next/link";
import { getEditorialArticles } from "@/lib/editorial/articles";

export const metadata = { title: "Articles · Newsroom" };

export default async function ArticlesPage() {
  const articles = await getEditorialArticles();
  return (
    <div className="studio-page">
      <header className="studio-page-header">
        <div><p className="eyebrow">Newsroom / Articles</p><h1>The article ledger</h1><p>Draft, examine, schedule, and publish from one accountable record.</p></div>
        <Link className="studio-primary-action" href="/dashboard/articles/new">New article <span>＋</span></Link>
      </header>
      <div className="studio-table-wrap">
        <table className="studio-table">
          <thead><tr><th>Title</th><th>Desk</th><th>Status</th><th>Author</th><th>Updated</th><th><span className="sr-only">Edit</span></th></tr></thead>
          <tbody>
            {articles.map((article) => (
              <tr key={article.id}>
                <td><strong>{article.title}</strong><span>/{article.slug}</span></td>
                <td>{article.column.replaceAll("_", " ")}</td>
                <td><em data-status={article.status}>{article.status.replaceAll("_", " ")}</em></td>
                <td>{article.authorName}</td>
                <td>{new Intl.DateTimeFormat("en-US", { month: "short", day: "numeric", year: "numeric" }).format(new Date(article.updatedAt))}</td>
                <td><Link href={`/dashboard/articles/${article.id}/edit`} aria-label={`Edit ${article.title}`}>Edit ↗</Link></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
