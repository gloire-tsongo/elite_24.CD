const sanitizeHtml = require('sanitize-html');

const articleHtmlOptions = {
  allowedTags: ['p', 'br', 'strong', 'em', 'u', 'h2', 'h3', 'blockquote', 'ul', 'ol', 'li', 'a', 'img'],
  allowedAttributes: {
    a: ['href', 'target', 'rel'],
    img: ['src', 'alt', 'title', 'loading']
  },
  allowedSchemes: ['http', 'https', 'mailto'],
  transformTags: { b: 'strong' }
};

function sanitizeArticleContent(content) {
  return sanitizeHtml(content, articleHtmlOptions);
}

module.exports = { sanitizeArticleContent };
