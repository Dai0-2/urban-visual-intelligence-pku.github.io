import { Marked } from 'marked';

const escape = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

// Markdown for short text fields such as a person's bio: paragraphs, emphasis, links and
// ordered/unordered lists. Raw HTML in the source is shown as text, not rendered.
const md = new Marked({ gfm: true, breaks: false, async: false });
md.use({ renderer: { html: ({ text }) => escape(text) } });

export function markdown(text: string | undefined): string {
  return text ? (md.parse(text.trim()) as string) : '';
}
