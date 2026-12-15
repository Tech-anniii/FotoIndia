
import type { ReactNode } from "react";

type BlogMark = {
  type: string;
  attrs?: Record<string, unknown>;
};

type BlogNode = {
  type: string;
  text?: string;
  attrs?: Record<string, unknown>;
  marks?: BlogMark[];
  content?: BlogNode[];
};

function getChildren(node: BlogNode): ReactNode[] {
  return (node.content ?? []).map((child, index) =>
    renderNode(child, index),
  );
}

function getSafeUrl(value: unknown): string | null {
  if (typeof value !== "string" || !value.trim()) return null;

  const url = value.trim();

  if (
    url.startsWith("/") ||
    url.startsWith("#") ||
    /^(https?:|mailto:|tel:)/i.test(url)
  ) {
    return url;
  }

  return null;
}

function applyMarks(
  text: ReactNode,
  marks: BlogMark[] = [],
): ReactNode {
  return marks.reduce<ReactNode>((content, mark, index) => {
    switch (mark.type) {
      case "bold":
        return <strong key={index}>{content}</strong>;

      case "italic":
        return <em key={index}>{content}</em>;

      case "underline":
        return <u key={index}>{content}</u>;

      case "strike":
        return <s key={index}>{content}</s>;

      case "code":
        return (
          <code
            key={index}
            className="rounded bg-[#eee8df] px-1.5 py-0.5 text-[0.9em]"
          >
            {content}
          </code>
        );

      case "link": {
        const href = getSafeUrl(mark.attrs?.href);

        if (!href) return content;

        const external = /^https?:\/\//i.test(href);

        return (
          <a
            key={index}
            href={href}
            target={external ? "_blank" : undefined}
            rel={external ? "noopener noreferrer" : undefined}
            className="text-[#80634d] underline decoration-[#a88965] underline-offset-4 transition hover:text-[#382b23]"
          >
            {content}
          </a>
        );
      }

      default:
        return content;
    }
  }, text);
}

function getTextContent(node: BlogNode): string {
  if (node.type === "text") return node.text ?? "";

  return (node.content ?? [])
    .map(getTextContent)
    .join("");
}

function renderNode(
  node: BlogNode,
  index: number,
): ReactNode {
  const children = getChildren(node);

  switch (node.type) {
    case "doc":
      return <div key={index}>{children}</div>;

    case "paragraph":
      return (
        <p key={index} className="mb-6 text-[15px] leading-8 text-[#554a40] sm:text-base sm:leading-9">
          {children}
        </p>
      );

    case "heading": {
      const level = node.attrs?.level;

      if (level === 1) {
        return (
          <h2 key={index} className="serif mb-6 mt-12 text-3xl leading-tight text-[#211d19] sm:text-4xl">
            {children}
          </h2>
        );
      }

      if (level === 2) {
        return (
          <h2 key={index} className="serif mb-5 mt-10 text-2xl leading-tight text-[#211d19] sm:text-3xl">
            {children}
          </h2>
        );
      }

      return (
        <h3 key={index} className="serif mb-4 mt-8 text-xl leading-snug text-[#211d19] sm:text-2xl">
          {children}
        </h3>
      );
    }

    case "bulletList":
      return (
        <ul key={index} className="mb-7 list-disc space-y-2 pl-7 text-[15px] leading-8 text-[#554a40] sm:text-base">
          {children}
        </ul>
      );

    case "orderedList":
      return (
        <ol key={index} className="mb-7 list-decimal space-y-2 pl-7 text-[15px] leading-8 text-[#554a40] sm:text-base">
          {children}
        </ol>
      );

    case "listItem":
      return <li key={index} className="pl-1">{children}</li>;

    case "blockquote":
      return (
        <blockquote
          key={index}
          className="serif my-10 border-l-[3px] border-[#a88965] bg-[#f1e9e1] px-6 py-5 text-xl italic leading-relaxed text-[#766456] sm:px-8 sm:text-2xl"
        >
          {children}
        </blockquote>
      );

    case "codeBlock":
      return (
        <pre
          key={index}
          className="my-8 overflow-x-auto rounded-xl bg-[#302820] p-5 text-sm leading-7 text-white"
        >
          <code>{getTextContent(node)}</code>
        </pre>
      );

    case "horizontalRule":
      return (
        <hr
          key={index}
          className="my-12 border-0 border-t border-[#ded3c6]"
        />
      );

    case "hardBreak":
      return <br key={index} />;

    case "image": {
      const src = getSafeUrl(node.attrs?.src);

      if (!src || !/^https?:\/\//i.test(src)) return null;

      const alt =
        typeof node.attrs?.alt === "string"
          ? node.attrs.alt
          : "Article image";

      return (
        <figure key={index} className="my-10">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={src}
            alt={alt}
            loading="lazy"
            className="h-auto w-full rounded-sm object-cover"
          />
          {typeof node.attrs?.title === "string" &&
            node.attrs.title && (
              <figcaption className="mt-3 text-center text-xs leading-6 text-[#8b7968]">
                {node.attrs.title}
              </figcaption>
            )}
        </figure>
      );
    }

    case "text":
      return (
        <span key={index}>
          {applyMarks(node.text ?? "", node.marks)}
        </span>
      );

    default:
      return null;
  }
}

type BlogContentProps = {
  content: Record<string, unknown>;
};

export default function BlogContent({
  content,
}: BlogContentProps) {
  if (
    !content ||
    typeof content !== "object" ||
    content.type !== "doc"
  ) {
    return null;
  }

  return (
    <article className="blog-article-content">
      {renderNode(content as BlogNode, 0)}
    </article>
  );
}
