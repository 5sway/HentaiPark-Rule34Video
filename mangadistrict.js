Park.register({
  key: 'mangadistrict',
  name: 'MangaDistrict',
  version: '0.1.1',
  minAppVersion: '0.15.6',
  type: 'comic',
  category: 'doujin',
  description: 'Англоязычная манхва на WordPress Madara: каталог, поиск, карточки серий и чтение глав.',
  homepage: 'https://mangadistrict.com/',
  domains: ['mangadistrict.com'],
  linkPatterns: ['mangadistrict\\.com/series/([^/?#]+)'],
  network: { mode: 'auto' },
  imageHeaders: { Referer: 'https://mangadistrict.com/' },
  defaultFeed: 'popular',
  feeds: [
    { key: 'popular', label: 'Популярное' },
    { key: 'latest', label: 'Последние обновления' },
  ],
  searchHint: 'Поиск по названию серии.',
  searchFilters: [{
    key: 'sort', label: 'Сортировка', type: 'select', default: 'views',
    values: [
      { value: 'views', label: 'По просмотрам' },
      { value: 'latest', label: 'По обновлению' },
      { value: 'new-manga', label: 'Недавно добавленные' },
      { value: 'alphabet', label: 'По алфавиту' },
    ],
  }],

  BASE: 'https://mangadistrict.com',

  async init() {
    await this.cookies.set('https://mangadistrict.com/', { mtp_view: 'classic' });
  },

  absoluteUrl(value, base = 'https://mangadistrict.com') {
    if (!value) return '';
    try {
      const url = new URL(value, base);
      if (url.protocol !== 'https:' || !/(^|\.)mangadistrict\.com$/i.test(url.hostname)) return '';
      url.hash = '';
      return url.toString();
    } catch { return ''; }
  },

  parseDoc(html) { return Park.html.parse(html); },

  imageFrom(img) {
    if (!img) return '';
    return this.absoluteUrl(
      img.getAttribute('data-wpfc-original-src') || img.getAttribute('data-src') ||
      img.getAttribute('data-lazy-src') || img.getAttribute('data-original') || img.getAttribute('src') || ''
    );
  },

  extractCards(doc) {
    const containers = [...doc.querySelectorAll('.page-item-detail, .c-tabs-item__content, .manga')];
    const seen = new Set();
    const items = [];
    for (const container of containers) {
      const anchor = container.querySelector('.post-title h3 a, .post-title h5 a, .post-title a, a[href*="/series/"]');
      if (!anchor) continue;
      const url = this.absoluteUrl(anchor.getAttribute('href'));
      if (!url || !/\/series\/[^/]+\/?$/i.test(new URL(url).pathname)) continue;
      const slug = new URL(url).pathname.split('/').filter(Boolean).at(-1);
      if (!slug || seen.has(slug)) continue;
      const title = (anchor.textContent || anchor.getAttribute('title') || '').trim();
      if (!title) continue;
      seen.add(slug);
      const img = container.querySelector('img');
      const authorNodes = [...container.querySelectorAll('.mg_author a, .author-content a')];
      items.push({
        id: slug, title, cover: this.imageFrom(img),
        subtitle: authorNodes.map(x => x.textContent.trim()).filter(Boolean).join(', '),
        authors: authorNodes.map(x => x.textContent.trim()).filter(Boolean),
      });
    }
    return items;
  },

  async listing({ page = 1, keyword = '', sort = 'views' } = {}) {
    const url = new URL('https://mangadistrict.com/series/');
    if (keyword.trim()) {
      url.searchParams.set('s', keyword.trim());
      url.searchParams.set('post_type', 'wp-manga');
    }
    if (sort) url.searchParams.set('m_orderby', sort);
    if (page > 1) url.pathname = `${url.pathname.replace(/\/$/, '')}/page/${Math.max(1, Number(page))}/`;
    const html = await this.http.text(url.toString(), { headers: { Referer: 'https://mangadistrict.com/' } });
    const doc = this.parseDoc(html);
    const items = this.extractCards(doc);
    const hasNext = !!doc.querySelector('.wp-pagenavi a.nextpostslink, .wp-pagenavi a.next, .pagination a.next, a.nextpostslink');
    if (!items.length && !doc.querySelector('.no-manga, .no-results, .not-found')) {
      throw Park.error('PARSE', 'MangaDistrict: не удалось распознать список серий');
    }
    return { items, page: Number(page) || 1, hasNext };
  },

  async feed(key, { page = 1 } = {}) {
    return this.listing({ page, sort: key === 'latest' ? 'latest' : 'views' });
  },

  async search({ keyword = '', page = 1, filters = {} } = {}) {
    return this.listing({ page, keyword, sort: filters.sort || 'views' });
  },

  async detail(id) {
    const slug = String(id).replace(/^.*\/series\//, '').replace(/[?#].*$/, '').replace(/\/$/, '');
    const url = this.absoluteUrl(`https://mangadistrict.com/series/${encodeURIComponent(slug)}/`);
    if (!url) throw Park.error('NOT_FOUND', 'Некорректная ссылка MangaDistrict');
    const html = await this.http.text(url, { headers: { Referer: 'https://mangadistrict.com/' } });
    const doc = this.parseDoc(html);
    const titleNode = doc.querySelector('h1, .post-title h1, .entry-title');
    const title = (titleNode?.textContent || doc.querySelector('meta[property="og:title"]')?.getAttribute('content') || '').trim();
    if (!title) throw Park.error('NOT_FOUND', 'Серия MangaDistrict не найдена');
    const coverNode = doc.querySelector('.summary_image img, .summary_image a img, .post-thumbnail img, .manga img');
    const descriptionNode = doc.querySelector('.summary__content, .description-summary, .summary_content, .post-content_item .summary-content');
    const chapters = [];
    const seen = new Set();
    for (const anchor of doc.querySelectorAll('li.wp-manga-chapter > a, li.wp-manga-chapter div.chapter-link a')) {
      const chapterUrl = this.absoluteUrl(anchor.getAttribute('href'), url);
      const chapterTitle = (anchor.textContent || '').trim();
      if (!chapterUrl || !chapterTitle || seen.has(chapterUrl)) continue;
      seen.add(chapterUrl);
      chapters.push({ id: chapterUrl, title: chapterTitle });
    }
    const authors = [...doc.querySelectorAll('.author-content a, .artist-content a, .mg_author a')].map(x => x.textContent.trim()).filter(Boolean);
    const tags = [...doc.querySelectorAll('.genres-content a, .wp-manga-tags a, .manga-genres a')].map(x => x.textContent.trim()).filter(Boolean);
    const status = (doc.querySelector('.post-content_item .summary-content, .post-status .summary-content')?.textContent || '').trim();
    return {
      id: slug, title, cover: this.imageFrom(coverNode), url,
      description: descriptionNode ? Park.html.text(descriptionNode) : '',
      authors: [...new Set(authors)], tags: [...new Set(tags)], subtitle: status, chapters: chapters.reverse(),
    };
  },

  async chapter(id, chapterId) {
    const url = this.absoluteUrl(String(chapterId), 'https://mangadistrict.com/');
    if (!url) throw Park.error('NOT_FOUND', 'Некорректная ссылка главы MangaDistrict');
    const html = await this.http.text(url, { headers: { Referer: 'https://mangadistrict.com/' } });
    const doc = this.parseDoc(html);
    const nodes = [...doc.querySelectorAll('div.page-break img:not(noscript img):not(#image-99999)')];
    const pages = nodes.map(img => {
      const image = img.getAttribute('data-wpfc-original-src') || img.getAttribute('data-src') ||
        img.getAttribute('data-lazy-src') || img.getAttribute('src');
      const imageUrl = this.absoluteUrl(image, url);
      return imageUrl ? { url: imageUrl } : null;
    }).filter(Boolean);
    if (!pages.length) throw Park.error('PARSE', 'MangaDistrict: изображения главы не найдены');
    return { pages };
  },
});
