"use client";

import Image from "@tiptap/extension-image";
import Placeholder from "@tiptap/extension-placeholder";
import { EditorContent, useEditor, type Editor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import { useEffect } from "react";

export function RichTextEditor({
  content,
  onChange,
  onReady,
}: {
  content: string;
  onChange: (html: string) => void;
  onReady: (editor: Editor | null) => void;
}) {
  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        heading: { levels: [2, 3, 4] },
        link: { openOnClick: false, autolink: true, defaultProtocol: "https" },
      }),
      Image.configure({ allowBase64: false, inline: false }),
      Placeholder.configure({ placeholder: "Begin where the signal becomes undeniable…" }),
    ],
    content,
    editorProps: {
      attributes: {
        class: "studio-prose",
        "aria-label": "Article body",
      },
    },
    onUpdate: ({ editor: currentEditor }) => onChange(currentEditor.getHTML()),
  });

  useEffect(() => {
    onReady(editor);
    return () => onReady(null);
  }, [editor, onReady]);

  if (!editor) return <div className="editor-loading">Opening the writing field…</div>;

  const setLink = () => {
    const current = editor.getAttributes("link").href as string | undefined;
    const href = window.prompt("Link URL", current ?? "https://");
    if (href === null) return;
    if (!href.trim()) editor.chain().focus().extendMarkRange("link").unsetLink().run();
    else editor.chain().focus().extendMarkRange("link").setLink({ href }).run();
  };

  return (
    <div className="rich-editor">
      <div className="editor-format-bar" aria-label="Text formatting controls">
        <button type="button" data-active={editor.isActive("bold")} onClick={() => editor.chain().focus().toggleBold().run()}><strong>B</strong><span>Bold</span></button>
        <button type="button" data-active={editor.isActive("italic")} onClick={() => editor.chain().focus().toggleItalic().run()}><em>I</em><span>Italic</span></button>
        <button type="button" data-active={editor.isActive("heading", { level: 2 })} onClick={() => editor.chain().focus().toggleHeading({ level: 2 }).run()}>H2<span>Heading</span></button>
        <button type="button" data-active={editor.isActive("blockquote")} onClick={() => editor.chain().focus().toggleBlockquote().run()}>“”<span>Quote</span></button>
        <button type="button" data-active={editor.isActive("bulletList")} onClick={() => editor.chain().focus().toggleBulletList().run()}>• List<span>Bullets</span></button>
        <button type="button" data-active={editor.isActive("link")} onClick={setLink}>↗<span>Link</span></button>
        <button type="button" disabled={!editor.can().undo()} onClick={() => editor.chain().focus().undo().run()}>↶<span>Undo</span></button>
        <button type="button" disabled={!editor.can().redo()} onClick={() => editor.chain().focus().redo().run()}>↷<span>Redo</span></button>
      </div>
      <EditorContent editor={editor} />
    </div>
  );
}
