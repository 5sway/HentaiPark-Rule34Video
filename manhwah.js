Park.register({
  key: 'manhwah',
  name: 'ManhwaH',
  version: '0.1.2',
  minAppVersion: '0.15.6',
  type: 'comic',
  category: 'doujin',
  description: 'Англоязычная манхва: каталог, фильтры по жанрам, детали и чтение глав.',
  homepage: 'https://manhwah.com/',
  domains: ['manhwah.com'],
  linkPatterns: ['manhwah\\.com/title-detail/([^/?#]+)'],
  network: { mode: 'auto', headers: { Accept: 'application/json, text/plain, */*' } },
  imageHeaders: {
    Referer: 'https://manhwah.com/',
    Accept: 'image/avif,image/webp,image/apng,image/svg+xml,image/*,*/*;q=0.8',
  },
  imageNetwork: { mode: 'browser', origin: 'https://manhwah.com', domains: ['manhwah.com'] },
  defaultFeed: 'popular',
  feeds: [
    { key: 'popular', label: 'Популярное' },
    { key: 'latest', label: 'Последние обновления' },
    { key: 'new', label: 'Недавно добавленные' },
    { key: 'rating', label: 'Высокий рейтинг' },
    { key: 'az', label: 'По алфавиту' },
  ],
  searchHint: 'Поиск по названию; можно выбрать сортировку.',
  searchFilters: [
    { key: 'sort', label: 'Сортировка', type: 'select', default: 'popular', values: [
      { value: 'popular', label: 'Популярное' }, { value: 'latest', label: 'Последние обновления' },
      { value: 'new', label: 'Недавно добавленные' }, { value: 'rating', label: 'Высокий рейтинг' },
      { value: 'az', label: 'По алфавиту' },
    ]},
    { key: 'genres', label: 'Жанры', type: 'multi', default: [], values: [
      { value: '3d', label: '3D' }, { value: '4-koma', label: '4-Koma' },
      { value: 'action', label: 'Action' }, { value: 'adaptation', label: 'Adaptation' },
      { value: 'adult', label: 'Adult' }, { value: 'adventure', label: 'Adventure' },
      { value: 'aliens', label: 'Aliens' }, { value: 'animals', label: 'Animals' },
      { value: 'anthology', label: 'Anthology' }, { value: 'award-winning', label: 'Award Winning' },
      { value: 'boys-love', label: "Boys' Love" }, { value: 'comedy', label: 'Comedy' },
      { value: 'comic', label: 'Comic' }, { value: 'comics', label: 'Comics' },
      { value: 'cooking', label: 'Cooking' }, { value: 'crime', label: 'Crime' },
      { value: 'crossdressing', label: 'Crossdressing' }, { value: 'delinquents', label: 'Delinquents' },
      { value: 'demons', label: 'Demons' }, { value: 'doujinshi', label: 'Doujinshi' },
      { value: 'drama', label: 'Drama' }, { value: 'ecchi', label: 'Ecchi' },
      { value: 'fan-colored', label: 'Fan Colored' }, { value: 'fantasy', label: 'Fantasy' },
      { value: 'full-color', label: 'Full Color' }, { value: 'genderswap', label: 'Genderswap' },
      { value: 'ghosts', label: 'Ghosts' }, { value: 'girls-love', label: "Girls' Love" },
      { value: 'gore', label: 'Gore' }, { value: 'gyaru', label: 'Gyaru' },
      { value: 'harem', label: 'Harem' }, { value: 'hentai', label: 'Hentai' },
      { value: 'historical', label: 'Historical' }, { value: 'horror', label: 'Horror' },
      { value: 'incest', label: 'Incest' }, { value: 'isekai', label: 'Isekai' },
      { value: 'josei-w', label: 'Josei(W)' }, { value: 'loli', label: 'Loli' },
      { value: 'long-strip', label: 'Long Strip' }, { value: 'mafia', label: 'Mafia' },
      { value: 'magic', label: 'Magic' }, { value: 'magical-girls', label: 'Magical Girls' },
      { value: 'manga', label: 'Manga' }, { value: 'manhua', label: 'Manhua' },
      { value: 'manhwa', label: 'Manhwa' }, { value: 'manhwa-18', label: 'Manhwa 18+' },
      { value: 'martial-arts', label: 'Martial Arts' }, { value: 'mature', label: 'Mature' },
      { value: 'mecha', label: 'Mecha' }, { value: 'medical', label: 'Medical' },
      { value: 'military', label: 'Military' }, { value: 'monster-girls', label: 'Monster Girls' },
      { value: 'monsters', label: 'Monsters' }, { value: 'music', label: 'Music' },
      { value: 'mystery', label: 'Mystery' }, { value: 'ninja', label: 'Ninja' },
      { value: 'office-workers', label: 'Office Workers' }, { value: 'official-colored', label: 'Official Colored' },
      { value: 'oneshot', label: 'Oneshot' }, { value: 'philosophical', label: 'Philosophical' },
      { value: 'police', label: 'Police' }, { value: 'post-apocalyptic', label: 'Post-Apocalyptic' },
      { value: 'psychological', label: 'Psychological' }, { value: 'reincarnation', label: 'Reincarnation' },
      { value: 'revenge', label: 'Revenge' }, { value: 'reverse-harem', label: 'Reverse Harem' },
      { value: 'romance', label: 'Romance' }, { value: 'samurai', label: 'Samurai' },
      { value: 'school-life', label: 'School Life' }, { value: 'sci-fi', label: 'Sci-Fi' },
      { value: 'seinen', label: 'Seinen' }, { value: 'self-published', label: 'Self-Published' },
      { value: 'sexual-violence', label: 'Sexual Violence' }, { value: 'shota', label: 'Shota' },
      { value: 'shoujo-g', label: 'Shoujo(G)' }, { value: 'shounen-ai', label: 'Shounen Ai' },
      { value: 'slice-of-life', label: 'Slice of Life' }, { value: 'smut', label: 'Smut' },
      { value: 'sports', label: 'Sports' }, { value: 'superhero', label: 'Superhero' },
      { value: 'supernatural', label: 'Supernatural' }, { value: 'survival', label: 'Survival' },
      { value: 'thriller', label: 'Thriller' }, { value: 'time-travel', label: 'Time Travel' },
      { value: 'traditional-games', label: 'Traditional Games' }, { value: 'tragedy', label: 'Tragedy' },
      { value: 'user-created', label: 'User Created' }, { value: 'vampires', label: 'Vampires' },
      { value: 'video-games', label: 'Video Games' }, { value: 'villainess', label: 'Villainess' },
      { value: 'virtual-reality', label: 'Virtual Reality' }, { value: 'web-comic', label: 'Web Comic' },
      { value: 'wuxia', label: 'Wuxia' }, { value: 'yaoi', label: 'Yaoi' },
      { value: 'yuri', label: 'Yuri' }, { value: 'zombies', label: 'Zombies' },
    ]},
  ],

  settings: [{
    key: 'rawChapters', label: 'Raw главы', type: 'select', default: 'untranslated',
    options: [
      { value: 'untranslated', label: 'Только если нет переведённых глав' },
      { value: 'always', label: 'Всегда показывать Raw' },
      { value: 'never', label: 'Не показывать Raw' },
    ],
  }],

  API: 'https://manhwah.com/api',

  async requestJson(path, params = {}) {
    const url = new URL(`${this.API}${path}`);
    for (const [key, value] of Object.entries(params)) {
      if (value !== undefined && value !== null && value !== '') url.searchParams.set(key, String(value));
    }
    return await this.http.json(url.toString(), { headers: { Accept: 'application/json, text/plain, */*', Referer: 'https://manhwah.com/', 'X-Requested-With': 'XMLHttpRequest' } });
  },

  listItem(row) {
    if (!row || row.id == null || !row.title) throw Park.error('PARSE', 'ManhwaH вернул некорректную карточку произведения');
    return {
      id: String(row.id), title: String(row.title), cover: row.cover_image || '',
      subtitle: [row.type, row.status].filter(Boolean).join(' · '),
      tags: (row.genres || []).map(x => typeof x === 'string' ? x : x?.name).filter(Boolean),
      authors: row.author ? [String(row.author)] : [],
      rating: Number(row.rating) || undefined,
    };
  },

  async listing({ page = 1, sort = 'popular', search = '', genres = [] } = {}) {
    const data = await this.requestJson('/comics', {
      page: Math.max(1, Number(page) || 1), limit: 24, sort,
      search: search.trim(), genres: genres.length ? genres.join(',') : '',
    });
    if (!Array.isArray(data?.data) || !data?.meta) throw Park.error('PARSE', 'ManhwaH вернул неизвестный формат каталога');
    const items = data.data.map(row => this.listItem(row));
    const current = Number(data.meta.page) || page;
    const totalPages = Number(data.meta.total_pages) || 0;
    return { items, page: current, totalPages: totalPages || undefined, hasNext: totalPages ? current < totalPages : items.length === 24 };
  },

  async feed(key, { page = 1 } = {}) {
    const sort = ['popular', 'latest', 'new', 'rating', 'az'].includes(key) ? key : 'popular';
    return this.listing({ page, sort });
  },

  async search({ keyword = '', page = 1, filters = {} } = {}) {
    const sort = filters.sort || 'popular';
    const genres = Array.isArray(filters.genres) ? filters.genres : [];
    return this.listing({ page, sort, search: keyword, genres });
  },

  async detail(id) {
    const data = await this.requestJson(`/comics/${encodeURIComponent(String(id))}`);
    const comic = data?.data;
    if (!comic || comic.id == null) throw Park.error('NOT_FOUND', 'Произведение ManhwaH не найдено');
    const chapters = (comic.chapters || []).slice().reverse().map(ch => ({ id: String(ch.id), title: `Chapter ${String(ch.chapter_number).replace(/\.0$/, '')}` }));
    const raws = (comic.raw_chapters || []).slice().reverse().map(ch => ({ id: String(ch.id), title: `Raw · Chapter ${String(ch.chapter_number).replace(/\.0$/, '')}` }));
    const rawMode = this.config.rawChapters || 'untranslated';
    const showRaws = rawMode === 'always' || (rawMode === 'untranslated' && chapters.length === 0);
    return {
      ...this.listItem(comic),
      url: `https://manhwah.com/title-detail/${encodeURIComponent(String(comic.id))}`,
      subtitle: comic.alternative_titles || '', description: comic.synopsis || '',
      authors: [comic.author, comic.artist].filter(Boolean).map(String),
      tags: (comic.genres || []).map(g => typeof g === 'string' ? g : g?.name).filter(Boolean),
      rating: Number(comic.rating) || undefined,
      chapters: [...chapters, ...(showRaws ? raws : [])],
    };
  },

  async chapter(id, chapterId) {
    const data = await this.requestJson(`/chapters/${encodeURIComponent(String(chapterId))}`);
    const reader = data?.data;
    if (!reader || !Array.isArray(reader.pages)) throw Park.error('PARSE', 'ManhwaH вернул некорректный список страниц главы');
    const pages = reader.pages.slice().sort((a, b) => Number(a.page_order) - Number(b.page_order)).map(page => {
      if (!page.image_url) throw Park.error('PARSE', 'В странице ManhwaH отсутствует адрес изображения');
      return { url: page.image_url, fallbacks: page.backup_url ? [page.backup_url] : undefined };
    });
    return { pages };
  },
});
