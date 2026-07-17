// utils/richtext.ts

export function escapeHtml(str = ""): string {
  return String(str)
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

function inline(text: string): string {
  return text
    .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
    .replace(/(?<!\*)\*(?!\*)(.+?)\*(?!\*)/g, "<em>$1</em>")
    .replace(/`(.+?)`/g, "<code>$1</code>")
    .replace(
      /\[(.+?)\]\((https?:\/\/[^\s]+)\)/g,
      '<a href="$2" target="_blank" rel="noopener noreferrer">$1</a>'
    );
}

export function richTextToHtml(raw = ""): string {
  if (!raw) return "";

  const text = escapeHtml(raw).replace(/\r\n/g, "\n");
  const lines = text.split("\n");

  const html: string[] = [];

  let unordered: string[] = [];
  let ordered: string[] = [];

  const flush = () => {
    if (unordered.length) {
      html.push(`<ul>${unordered.join("")}</ul>`);
      unordered = [];
    }

    if (ordered.length) {
      html.push(`<ol>${ordered.join("")}</ol>`);
      ordered = [];
    }
  };

  for (const line of lines) {
    const trimmed = line.trim();

    if (!trimmed) {
      flush();
      continue;
    }

    // -----

    if (/^---+$/.test(trimmed)) {
      flush();
      html.push("<hr>");
      continue;
    }

    // Heading

    const heading = trimmed.match(/^(#{1,6})\s+(.*)$/);

    if (heading) {
      flush();

      const level = Math.min(heading[1].length, 6);

      html.push(`<h${level}>${inline(heading[2])}</h${level}>`);

      continue;
    }

    // Quote

    if (trimmed.startsWith("> ")) {
      flush();

      html.push(`<blockquote>${inline(trimmed.slice(2))}</blockquote>`);

      continue;
    }

    // Bullet

    if (/^[-*]\s+/.test(trimmed)) {
      unordered.push(
        `<li>${inline(trimmed.replace(/^[-*]\s+/, ""))}</li>`
      );
      continue;
    }

    // Number

    if (/^\d+\.\s+/.test(trimmed)) {
      ordered.push(
        `<li>${inline(trimmed.replace(/^\d+\.\s+/, ""))}</li>`
      );
      continue;
    }

    flush();

    html.push(`<p>${inline(trimmed)}</p>`);
  }

  flush();

  return html.join("\n");
}

export function optionalImage(
  src?: string | null,
  alt = "",
  classes = ""
): string {
  if (!src) return "";

  return `
<img
src="${escapeHtml(src)}"
alt="${escapeHtml(alt)}"
loading="lazy"
decoding="async"
class="${classes}"
/>`;
}