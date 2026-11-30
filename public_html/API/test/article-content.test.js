const test = require('node:test');
const assert = require('node:assert/strict');
const { sanitizeArticleContent } = require('../src/utils/article-content');

test('preserves bold formatting from the article editor when saving', () => {
  const content = sanitizeArticleContent('<p>Texte normal</p><p><b>Première ligne</b><br><b>Deuxième ligne</b> et <strong>gras conservé</strong></p>');

  assert.match(content, /<strong>Première ligne<\/strong>/);
  assert.match(content, /<strong>Deuxième ligne<\/strong>/);
  assert.match(content, /<strong>gras conservé<\/strong>/);
});

test('continues to remove unsafe markup while preserving bold text', () => {
  const content = sanitizeArticleContent('<p><b>Texte en gras</b></p><script>alert(1)</script>');

  assert.match(content, /<strong>Texte en gras<\/strong>/);
  assert.doesNotMatch(content, /script|alert/);
});
