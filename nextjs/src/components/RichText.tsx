type Block = {
  type: string;
  children?: { type: string; text?: string }[];
  format?: string;
};

function extractTextFromBlocks(blocks: unknown): string {
  if (typeof blocks === "string") return blocks;
  if (!blocks || !Array.isArray(blocks)) return String(blocks ?? "");

  return blocks
    .map((block: Block) => {
      if (block.children) {
        return block.children
          .map((c) => (c.text ?? ""))
          .join("");
      }
      return "";
    })
    .join("\n\n");
}

function RichTextBlock({ block }: { block: Block }) {
  if (block.type === "paragraph" && block.children) {
    return (
      <p className="mb-4">
        {block.children.map((child, i) =>
          child.type === "text" ? (
            <span key={i}>{child.text}</span>
          ) : null
        )}
      </p>
    );
  }
  if (block.type === "heading" && block.children) {
    const level = (block as Block & { level?: number }).level ?? 2;
    const text = block.children.map((c) => c.text).join("");
    const className = "font-heading mb-4 mt-8 text-xl font-semibold";
    if (level === 1) return <h1 className={className}>{text}</h1>;
    if (level === 2) return <h2 className={className}>{text}</h2>;
    if (level === 3) return <h3 className={className}>{text}</h3>;
    return <h2 className={className}>{text}</h2>;
  }
  if (block.type === "list" && block.children) {
    return (
      <ul className="mb-4 list-disc pl-6">
        {block.children.map((c, i) => (
          <li key={i}>{c.text}</li>
        ))}
      </ul>
    );
  }
  return null;
}

export function RichText({ content }: { content: unknown }) {
  if (typeof content === "string") {
    return <div className="whitespace-pre-line">{content}</div>;
  }

  if (Array.isArray(content)) {
    return (
      <div className="prose max-w-none font-body">
        {(content as Block[]).map((block, i) => (
          <RichTextBlock key={i} block={block} />
        ))}
      </div>
    );
  }

  return <div>{String(content ?? "")}</div>;
}
