Park.register({
  i18n: {
    'zh-Hant': {
      '打开网站': '開啟網站',
      '在应用内打开 Rule34Video。目录、搜索、筛选和播放器均由原站提供。': '在應用程式內開啟 Rule34Video。目錄、搜尋、篩選和播放器均由原站提供。',
    },
    ja: {
      '打开网站': 'サイトを開く',
      '在应用内打开 Rule34Video。目录、搜索、筛选和播放器均由原站提供。': 'Rule34Video をアプリ内で開きます。カタログ、検索、フィルター、プレーヤーは元のサイトが提供します。',
    },
    ko: {
      '打开网站': '사이트 열기',
      '在应用内打开 Rule34Video。目录、搜索、筛选和播放器均由原站提供。': '앱 내에서 Rule34Video를 엽니다. 카탈로그, 검색, 필터 및 플레이어는 원본 사이트에서 제공합니다.',
    },
    en: {
      '打开网站': 'Open website',
      '在应用内打开 Rule34Video。目录、搜索、筛选和播放器均由原站提供。': 'Open Rule34Video inside the app. The original site provides the catalog, search, filters and player.',
    },
    es: {
      '打开网站': 'Abrir sitio web',
      '在应用内打开 Rule34Video。目录、搜索、筛选和播放器均由原站提供。': 'Abre Rule34Video dentro de la aplicación. El sitio original proporciona el catálogo, la búsqueda, los filtros y el reproductor.',
    },
    ru: {
      '打开网站': 'Открыть сайт',
      '在应用内打开 Rule34Video。目录、搜索、筛选和播放器均由原站提供。': 'Открывает Rule34Video внутри приложения. Каталог, поиск, фильтры и плеер предоставляет сам сайт.',
    },
    ar: {
      '打开网站': 'فتح الموقع',
      '在应用内打开 Rule34Video。目录、搜索、筛选和播放器均由原站提供。': 'يفتح Rule34Video داخل التطبيق. يوفر الموقع الأصلي الكتالوج والبحث وعوامل التصفية ومشغل الفيديو.',
    },
  },

  key: 'rule34video',
  name: 'Rule34Video',
  version: '0.1.0',
  minAppVersion: '0.15.6',
  type: 'video',
  category: 'adult',
  language: 'en',
  homepage: 'https://rule34video.com/',
  domains: ['rule34video.com'],
  description: '在应用内打开 Rule34Video。目录、搜索、筛选和播放器均由原站提供。',
  defaultFeed: 'open',
  feeds: [{ key: 'open', label: '打开网站' }],

  async feed(key) {
    if (key !== 'open') throw Park.error('CONFIG', '未知列表');

    return {
      items: [{
        id: 'browse',
        title: 'Rule34Video',
        url: 'https://rule34video.com/',
      }],
      page: 1,
      hasNext: false,
    };
  },

  async detail(id) {
    if (id !== 'browse') throw Park.error('NOT_FOUND', '入口不存在');

    return {
      id: 'browse',
      title: 'Rule34Video',
      url: 'https://rule34video.com/',
      description: '在应用内打开 Rule34Video。目录、搜索、筛选和播放器均由原站提供。',
      chapters: null,
    };
  },

  async webVideo(id) {
    if (id !== 'browse') throw Park.error('NOT_FOUND', '入口不存在');

    // Keep navigation inside the declared site domain. No site content is fetched or indexed.
    return { url: 'https://rule34video.com/' };
  },
});
