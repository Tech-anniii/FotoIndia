
"use client";

import { useEffect, useState } from "react";
import { EditorContent, useEditor } from "@tiptap/react";
import StarterKit from "@tiptap/starter-kit";
import Link from "@tiptap/extension-link";
import Image from "@tiptap/extension-image";
import Underline from "@tiptap/extension-underline";
import ImageUpload from "@/components/admin/ImageUpload";

type BlogEditorProps = {
  value: Record<string, unknown>;
  onChange: (content: Record<string, unknown>) => void;
};

const emptyContent = {
  type: "doc",
  content: [{ type: "paragraph" }],
};

const toolbarButtonClass =
  "rounded-lg border border-[#d8cec2] px-3 py-2 text-sm transition hover:bg-[#e9dfd3] disabled:cursor-not-allowed disabled:opacity-40";

export default function BlogEditor({
  value,
  onChange,
}: BlogEditorProps) {
  const [imageUrl, setImageUrl] = useState("");
  const [imageAlt, setImageAlt] = useState("");

  const editor = useEditor({
    immediatelyRender: false,
    extensions: [
      StarterKit.configure({
        link: false,
        underline: false,
      }),
      Link.configure({
        openOnClick: false,
        HTMLAttributes: {
          rel: "noopener noreferrer",
          target: "_blank",
        },
      }),
      Underline,
      Image.configure({
        inline: false,
        allowBase64: false,
        HTMLAttributes: {
          class: "my-6 rounded-xl max-w-full h-auto",
        },
      }),
    ],
    content: value ?? emptyContent,
    editorProps: {
      attributes: {
        class:
          "blog-editor-content min-h-[350px] px-5 py-5 text-[15px] leading-8 text-[#382b23] outline-none",
        "aria-label": "Blog article content editor",
      },
    },
    onUpdate: ({ editor: currentEditor }) => {
      onChange(
        currentEditor.getJSON() as Record<string, unknown>,
      );
    },
  });

  useEffect(() => {
    if (!editor || !imageUrl) return;

    editor
      .chain()
      .focus()
      .setImage({
        src: imageUrl,
        alt: imageAlt.trim() || "Blog article image",
      })
      .run();

    setImageUrl("");
  }, [editor, imageUrl, imageAlt]);

  if (!editor) {
    return (
      <div className="rounded-xl border border-[#ded3c6] p-6 text-sm text-neutral-500">
        Loading article editor...
      </div>
    );
  }

  function addLink() {
    if (!editor) return;

    const previousUrl = editor.getAttributes("link").href;
    const url = window.prompt("Enter the link URL:", previousUrl);

    if (url === null) return;

    if (!url.trim()) {
      editor.chain().focus().unsetLink().run();
      return;
    }

    editor
      .chain()
      .focus()
      .extendMarkRange("link")
      .setLink({ href: url.trim() })
      .run();
  }

  return (
    <div className="grid gap-4">
      <div className="overflow-hidden rounded-2xl border border-[#ded3c6] bg-[#fffdf9]">
        <div className="flex flex-wrap gap-2 border-b border-[#ded3c6] bg-[#f4eee7] p-3">
          <button
            type="button"
            className={`${toolbarButtonClass} ${editor.isActive("bold") ? "bg-[#382b23] text-white" : ""}`}
            onClick={() => editor.chain().focus().toggleBold().run()}
            aria-label="Bold"
            aria-pressed={editor.isActive("bold")}
          >
            <strong>B</strong>
          </button>

          <button
            type="button"
            className={`${toolbarButtonClass} ${editor.isActive("italic") ? "bg-[#382b23] text-white" : ""}`}
            onClick={() => editor.chain().focus().toggleItalic().run()}
            aria-label="Italic"
            aria-pressed={editor.isActive("italic")}
          >
            <em>I</em>
          </button>

          <button
            type="button"
            className={`${toolbarButtonClass} ${editor.isActive("underline") ? "bg-[#382b23] text-white" : ""}`}
            onClick={() => editor.chain().focus().toggleUnderline().run()}
            aria-label="Underline"
            aria-pressed={editor.isActive("underline")}
          >
            <span className="underline">U</span>
          </button>

          <button
            type="button"
            className={`${toolbarButtonClass} ${editor.isActive("strike") ? "bg-[#382b23] text-white" : ""}`}
            onClick={() => editor.chain().focus().toggleStrike().run()}
            aria-label="Strikethrough"
            aria-pressed={editor.isActive("strike")}
          >
            <s>S</s>
          </button>

          <span className="mx-1 w-px bg-[#d8cec2]" />

          {[1, 2, 3].map((level) => (
            <button
              key={level}
              type="button"
              className={`${toolbarButtonClass} ${editor.isActive("heading", { level }) ? "bg-[#382b23] text-white" : ""}`}
              onClick={() =>
                editor
                  .chain()
                  .focus()
                  .toggleHeading({
                    level: level as 1 | 2 | 3,
                  })
                  .run()
              }
              aria-label={`Heading ${level}`}
              aria-pressed={editor.isActive("heading", { level })}
            >
              H{level}
            </button>
          ))}

          <span className="mx-1 w-px bg-[#d8cec2]" />

          <button
            type="button"
            className={`${toolbarButtonClass} ${editor.isActive("bulletList") ? "bg-[#382b23] text-white" : ""}`}
            onClick={() => editor.chain().focus().toggleBulletList().run()}
          >
            • List
          </button>

          <button
            type="button"
            className={`${toolbarButtonClass} ${editor.isActive("orderedList") ? "bg-[#382b23] text-white" : ""}`}
            onClick={() => editor.chain().focus().toggleOrderedList().run()}
          >
            1. List
          </button>

          <button
            type="button"
            className={`${toolbarButtonClass} ${editor.isActive("blockquote") ? "bg-[#382b23] text-white" : ""}`}
            onClick={() => editor.chain().focus().toggleBlockquote().run()}
          >
            Quote
          </button>

          <button
            type="button"
            className={`${toolbarButtonClass} ${editor.isActive("codeBlock") ? "bg-[#382b23] text-white" : ""}`}
            onClick={() => editor.chain().focus().toggleCodeBlock().run()}
          >
            Code
          </button>

          <span className="mx-1 w-px bg-[#d8cec2]" />

          <button
            type="button"
            className={toolbarButtonClass}
            onClick={addLink}
          >
            Link
          </button>

          <button
            type="button"
            className={toolbarButtonClass}
            onClick={() =>
              editor.chain().focus().setHorizontalRule().run()
            }
          >
            Divider
          </button>

          <span className="mx-1 w-px bg-[#d8cec2]" />

          <button
            type="button"
            className={toolbarButtonClass}
            onClick={() => editor.chain().focus().undo().run()}
            disabled={!editor.can().undo()}
          >
            Undo
          </button>

          <button
            type="button"
            className={toolbarButtonClass}
            onClick={() => editor.chain().focus().redo().run()}
            disabled={!editor.can().redo()}
          >
            Redo
          </button>
        </div>

        <EditorContent editor={editor} />
      </div>

      <div className="grid gap-3 rounded-2xl border border-[#ded3c6] bg-[#f8f3ed] p-4">
        <div>
          <h3 className="text-sm font-semibold text-[#382b23]">
            Insert an image into your article
          </h3>
          <p className="mt-1 text-xs text-neutral-600">
            Upload an image to Supabase and insert it at the current cursor position.
          </p>
        </div>

        <label
          htmlFor="blog-editor-image-alt"
          className="text-sm font-medium text-[#382b23]"
        >
          Image description (alt text)
        </label>

        <input
          id="blog-editor-image-alt"
          value={imageAlt}
          onChange={(event) => setImageAlt(event.target.value)}
          placeholder="Describe the image"
          className="min-h-11 rounded-lg border border-[#ded3c6] bg-white px-3 text-sm outline-none focus:border-[#80634d]"
        />

        <ImageUpload
          value=""
          alt={imageAlt}
          folder="blog"
          onChange={setImageUrl}
        />
      </div>

      <style jsx global>{`
        .blog-editor-content p {
          margin-bottom: 1rem;
        }

        .blog-editor-content h1 {
          margin: 1.5rem 0 1rem;
          font-size: 2rem;
          line-height: 1.2;
          font-weight: 600;
        }

        .blog-editor-content h2 {
          margin: 1.5rem 0 0.75rem;
          font-size: 1.5rem;
          line-height: 1.3;
          font-weight: 600;
        }

        .blog-editor-content h3 {
          margin: 1.25rem 0 0.75rem;
          font-size: 1.2rem;
          line-height: 1.4;
          font-weight: 600;
        }

        .blog-editor-content ul {
          list-style: disc;
          padding-left: 1.5rem;
          margin-bottom: 1rem;
        }

        .blog-editor-content ol {
          list-style: decimal;
          padding-left: 1.5rem;
          margin-bottom: 1rem;
        }

        .blog-editor-content blockquote {
          border-left: 3px solid #9b8068;
          padding-left: 1rem;
          margin: 1.5rem 0;
          color: #766456;
          font-style: italic;
        }

        .blog-editor-content a {
          color: #80634d;
          text-decoration: underline;
        }

        .blog-editor-content img {
          display: block;
          max-width: 100%;
          height: auto;
          border-radius: 0.75rem;
          margin: 1.5rem 0;
        }

        .blog-editor-content hr {
          margin: 2rem 0;
          border-color: #ded3c6;
        }

        .blog-editor-content pre {
          overflow-x: auto;
          padding: 1rem;
          border-radius: 0.75rem;
          background: #302820;
          color: #fff;
        }
      `}</style>
    </div>
  );
}
