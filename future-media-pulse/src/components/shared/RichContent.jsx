import { sanitizeRichHtml } from '@/lib/richContent';

const baseClass =
  'rich-content prose prose-lg max-w-none prose-headings:text-[#1B2A5E] prose-headings:font-black prose-a:text-[#E85D2C] prose-strong:text-[#1B2A5E] prose-p:text-gray-700 prose-p:leading-relaxed prose-li:leading-relaxed prose-blockquote:font-normal prose-blockquote:not-italic';

export default function RichContent({ html, className = '' }) {
  if (!html) return null;

  return (
    <div
      className={className ? `${baseClass} ${className}` : baseClass}
      dangerouslySetInnerHTML={{ __html: sanitizeRichHtml(html) }}
    />
  );
}
