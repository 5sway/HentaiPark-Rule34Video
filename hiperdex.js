Park.register({
  key: 'hiperdex',
  name: 'HiperDex',
  version: '0.1.2',
  minAppVersion: '0.15.6',
  type: 'comic',
  category: 'doujin',
  description: 'Англоязычная и португалоязычная манхва: каталог, поиск, главы и чтение.',
  homepage: 'https://hiperdex.com/',
  domains: ['hiperdex.com'],
  linkPatterns: ['hiperdex\\.com/manga/([^/?#]+)'],
  network: { mode: 'auto', headers: { Accept: 'application/json, text/plain, */*' } },
  imageNetwork: { mode: 'browser', origin: 'https://hiperdex.com', domains: ['r2d2storage.com'] },
  imageHeaders: { Referer: 'https://hiperdex.com/' },
  defaultFeed: 'popular',
  feeds: [
    { key: 'popular', label: 'Популярное' },
    { key: 'recent', label: 'Последние обновления' },
    { key: 'newest', label: 'Новые серии' },
  ],
  searchHint: 'Поиск по названию; сортировка, тип, статус и возрастной рейтинг.',
  searchFilters: [
    { key: 'sort', label: 'Сортировка', type: 'select', default: 'relevance', values: [
      { value: 'relevance', label: 'По релевантности' }, { value: 'popular', label: 'Популярное' },
      { value: 'score', label: 'По рейтингу' }, { value: 'recent', label: 'Последние обновления' },
      { value: 'newest', label: 'Сначала новые' }, { value: 'oldest', label: 'Сначала старые' },
      { value: 'alphabetical', label: 'По алфавиту' },
    ]},
    { key: 'type', label: 'Тип', type: 'select', default: '', values: [
      { value: '', label: 'Любой' }, { value: 'manga', label: 'Manga' }, { value: 'manhwa', label: 'Manhwa' },
      { value: 'manhua', label: 'Manhua' }, { value: 'webtoon', label: 'Webtoon' }, { value: 'one_shot', label: 'One Shot' },
    ]},
    { key: 'status', label: 'Статус', type: 'select', default: '', values: [
      { value: '', label: 'Любой' }, { value: 'ongoing', label: 'Онгоинг' }, { value: 'completed', label: 'Завершено' },
      { value: 'hiatus', label: 'Перерыв' }, { value: 'cancelled', label: 'Отменено' },
    ]},
    { key: 'contentRating', label: 'Возрастной рейтинг', type: 'select', default: 'pornographic', values: [
      { value: 'pornographic', label: 'Pornographic' }, { value: 'erotica', label: 'Erotica' },
      { value: 'suggestive', label: 'Suggestive' }, { value: 'safe', label: 'Safe' },
    ]},
  ],

  API: 'https://hiperdex.com/api/trpc/',
  API_KEY: 'yceqt7qgu004',
  sessionReady: false,

  async ensureSession() {
    if (this.sessionReady) return;
    await this.http.text('https://hiperdex.com/', { headers: { Accept: 'text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8' } });
    this.sessionReady = true;
  },

  unwrapTrpc(data) {
    const value = Array.isArray(data) ? data[0] : data;
    const result = value?.result?.data?.json ?? value?.result?.data ?? value?.data?.json ?? value?.data ?? value;
    if (value?.error || result?.error) throw Park.error('HTTP', 'HiperDex API вернул ошибку');
    return result;
  },

  async trpc(procedure, input) {
    await this.ensureSession();
    const url = new URL(`${this.API}${procedure}`);
    if (input !== undefined) url.searchParams.set('input', JSON.stringify({ json: input }));
    const headers = { Accept: 'application/json', Referer: 'https://hiperdex.com/', 'x-cfg-auth': this.API_KEY };
    try {
      return this.unwrapTrpc(await this.http.json(url.toString(), { headers }));
    } catch (error) {
      this.sessionReady = false;
      await this.ensureSession();
      return this.unwrapTrpc(await this.http.json(url.toString(), { headers }));
    }
  },

  toItem(row) {
    if (!row || row.id == null || !row.slug || !row.title) throw Park.error('PARSE', 'HiperDex вернул некорректную карточку');
    return {
      id: String(row.slug), title: String(row.title), cover: row.coverUrl || '',
      subtitle: [row.type, row.status, row.contentRating].filter(Boolean).join(' · '),
      authors: Array.isArray(row.authors) ? row.authors.map(String) : [],
      tags: Array.isArray(row.genres) ? row.genres.map(String) : [],
      rating: Number(row.score) || undefined,
    };
  },

  async listing({ page = 1, keyword = '', filters = {}, sort } = {}) {
    const input = {
      q: keyword, sort: sort || filters.sort || 'popular',
      filters: {
        ...(filters.type ? { type: filters.type } : {}),
        ...(filters.status ? { status: filters.status } : {}),
        ...(filters.contentRating ? { contentRating: filters.contentRating } : {}),
      },
      limit: 30,
      offset: (Math.max(1, Number(page) || 1) - 1) * 30,
      maxRating: filters.contentRating || 'pornographic',
    };
    const data = await this.trpc('search.query', input);
    if (!Array.isArray(data?.hits)) throw Park.error('PARSE', 'HiperDex вернул неизвестный формат каталога');
    const items = data.hits.map(row => this.toItem(row));
    return { items, page: Math.max(1, Number(page) || 1), total: Number(data.total) || undefined, hasNext: items.length === 30 };
  },

  async feed(key, { page = 1 } = {}) {
    const sort = key === 'recent' ? 'recent' : key === 'newest' ? 'newest' : 'popular';
    return this.listing({ page, sort });
  },

  async search({ keyword = '', page = 1, filters = {} } = {}) {
    return this.listing({ page, keyword, filters });
  },

  async detail(id) {
    const series = await this.trpc('series.bySlugWithGenres', { slug: String(id) });
    if (!series || series.id == null || !series.slug) throw Park.error('NOT_FOUND', 'Серия HiperDex не найдена');
    const chaptersData = await this.trpc('series.chapters', { seriesId: Number(series.id) });
    if (!Array.isArray(chaptersData)) throw Park.error('PARSE', 'HiperDex вернул некорректный список глав');
    const chapters = chaptersData.slice().reverse().map(ch => ({
      id: `${String(ch.number)}:${String(ch.id)}`,
      title: ch.title && /\d+(?:\.\d+)?/.test(ch.title) ? String(ch.title) : `Chapter ${String(ch.number).replace(/\.0$/, '')}${ch.title ? ` · ${ch.title}` : ''}`,
    }));
    return {
      ...this.toItem(series),
      url: `https://hiperdex.com/manga/${encodeURIComponent(String(series.slug))}`,
      description: series.synopsis || '',
      authors: Array.isArray(series.authors) ? series.authors.map(String) : [],
      tags: [...(Array.isArray(series.genres) ? series.genres.map(String) : []), series.type, series.contentRating].filter(Boolean),
      chapters,
    };
  },

  async chapter(id, chapterId) {
    const [number, rawId] = String(chapterId).split(':');
    const pages = await this.trpc('reader.chapterPages', {
      seriesSlug: String(id), chapterNumber: Number(number),
      ...(rawId ? { chapterId: Number(rawId) } : {}),
    });
    if (!Array.isArray(pages)) throw Park.error('PARSE', 'HiperDex вернул некорректные страницы главы');
    const ordered = pages.slice().sort((a, b) => Number(a.pageOrder) - Number(b.pageOrder));
    if (!ordered.length) throw Park.error('EMPTY_RESULT', 'В этой главе пока нет страниц');
    return { pages: ordered.map(page => ({ url: page.avifUrl || page.webpUrl })).filter(page => page.url) };
  },
});
