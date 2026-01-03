import { marked } from 'marked';
import DOMPurify from 'dompurify';

export const parseMarkdown = (text) => {
  const rawHtml = marked.parse(text);
  return DOMPurify.sanitize(rawHtml);
};