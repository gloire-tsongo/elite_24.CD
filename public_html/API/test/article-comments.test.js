const test = require('node:test');
const assert = require('node:assert/strict');
const path = require('node:path');
const ejs = require('ejs');

function renderArticle(comments) {
  return ejs.renderFile(path.join(__dirname, '../src/views/article.ejs'), {
    article: {
      id: 1,
      titre: 'Test Article',
      category: { nom: 'News' },
      publishedAt: new Date('2026-11-30T00:00:00Z'),
      coverImage: null,
      mediaType: 'texte',
      mediaUrl: null,
      contenu: '<p>Article body</p>',
      comments
    },
    shareUrl: 'https://example.com/article-test',
    description: 'Test description',
    socialImageUrl: '',
    publicBaseUrl: '',
    commentSent: false,
    videoEmbedUrl: null,
    imageUrl: () => ''
  });
}

test('shows approved comments and a link to them on the article', async () => {
  const html = await renderArticle([{
    authorName: 'Reader',
    message: 'A helpful comment',
    createdAt: new Date('2026-11-29T00:00:00Z')
  }]);

  assert.match(html, /href="#approved-comments"/);
  assert.match(html, /Lire les commentaires/);
  assert.match(html, /Commentaires \(1\)/);
  assert.match(html, /A helpful comment/);
});

test('hides the comments link and list when no comments are approved', async () => {
  const html = await renderArticle([]);

  assert.doesNotMatch(html, /href="#approved-comments"/);
  assert.doesNotMatch(html, /id="approved-comments"/);
  assert.match(html, /Réagir à cet article/);
});
