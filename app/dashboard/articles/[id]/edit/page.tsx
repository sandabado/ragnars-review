import { notFound } from "next/navigation";
import { ArticleEditor } from "@/app/components/editor/article-editor";
import { isSupabaseConfigured } from "@/lib/config/environment";
import { getEditorialArticle } from "@/lib/editorial/articles";

export const metadata = { title: "Edit article · Newsroom" };

export default async function EditArticlePage({ params }: { params: Promise<{ id: string }> }) {
  const { id } = await params;
  const article = await getEditorialArticle(id);
  if (!article) notFound();
  return <ArticleEditor article={article} preview={!isSupabaseConfigured()} />;
}
