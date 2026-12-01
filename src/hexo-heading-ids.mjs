// Posts came from Hexo, whose heading IDs keep their case (`#Style-Guide`).
// Astro lowercases them, which would break old links to sections, so set
// Hexo's IDs first; Astro keeps an ID that is already there.
const separators = /[\s~`!@#$%^&*()\-_+=[\]{}|\;:"'<>,.?/]+/g;

export const hexoHeadingIds = {
  name: 'hexo-heading-ids',
  element: {
    filter: ['h1', 'h2', 'h3', 'h4', 'h5', 'h6'],
    visit(node, ctx) {
      const id = ctx.textContent(node).replace(separators, '-').replace(/^-+|-+$/g, '');
      ctx.setProperty(node, 'id', id);
    },
  },
};
