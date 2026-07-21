import { ArticleEditor } from "@/app/components/editor/article-editor";
import { isSupabaseConfigured } from "@/lib/config/environment";

export const metadata = { title: "New article · Newsroom" };

export default function NewArticlePage() {
  return <ArticleEditor preview={!isSupabaseConfigured()} />;
}
