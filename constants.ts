import { Content } from './types';

export const INITIAL_CONTENT: Content[] = [
  {
    id: '1',
    title: 'الكثبان الرملية: الجزء الثاني',
    description: 'يستكشف بول أتريدس الرحلة الروحية والمادية ليصبح المهدي المنتظر، بينما يحاول منع مستقبل مروع لا يراه سواه.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/1pdfLvkbY9ohJlCjQH2CZjjYVvJ.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/original/xOMo8BRK7PfcJv9JCnx7s5hj0PX.jpg',
    year: 2024,
    rating: 8.8,
    type: 'movie',
    category: 'foreign',
    servers: [
      { id: 's1', name: 'سيرفر سريع', url: 'https://www.youtube.com/embed/Way9Dexny3w' },
      { id: 's2', name: 'جودة عالية', url: 'https://www.youtube.com/embed/Way9Dexny3w?start=10' }
    ],
    addedAt: 1715000000000
  },
  {
    id: '2',
    title: 'الحشاشين',
    description: 'تدور الأحداث في إطار تاريخي، في القرن الحادي عشر، حول زعيم الحشاشين الحسن الصباح، وعن قيادته للفرقة التي اشتهرت بتنفيذ عمليات اغتيالات دموية لشخصيات مرموقة في تلك المرحلة.',
    posterUrl: 'https://rightbrain.art/wp-content/uploads/2024/03/El-Hashashin.jpg',
    backdropUrl: 'https://media.gemini.media/img/large/2024/3/11/2024_3_11_13_40_37_374.jpg',
    year: 2024,
    rating: 9.1,
    type: 'series',
    category: 'arabic',
    servers: [
      { id: 's1', name: 'المشغل الرئيسي', url: 'https://www.youtube.com/embed/J1r8gC1nNZY' }
    ],
    addedAt: 1715000050000
  },
  {
    id: '3',
    title: 'أوبنهايمر',
    description: 'قصة العالم الأمريكي روبرت أوبنهايمر ودوره في تطوير القنبلة الذرية، وكيف غير هذا الاختراع وجه العالم للأبد.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/8Gxv8gSFCU0XGDykEGv7zR1n2ua.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/original/fm6KqXpk3M2HVveHwCrBSSBaO0V.jpg',
    year: 2023,
    rating: 8.9,
    type: 'movie',
    category: 'foreign',
    servers: [
        { id: 's1', name: 'سيرفر 1', url: 'https://www.youtube.com/embed/uYPbbksJxIg' }
    ],
    addedAt: 1714000000000
  },
  {
    id: '4',
    title: 'فاصل من اللحظات اللذيذة',
    description: 'تدور أحداث الفيلم في إطار كوميدي ممزوج بالرومانسية، حول زوجين، تتحول حياتهما بالصدفة إلى حياة مليئة بالمفارقات.',
    posterUrl: 'https://upload.wikimedia.org/wikipedia/ar/5/52/Fasel_Men_Al_Lahazat_Al_Laziza_Poster.jpg',
    backdropUrl: 'https://etbilarabi.com/sites/default/files/styles/article_landing/public/2024-04/fasel-min-al-lahzat-al-la33eeza.jpg',
    year: 2024,
    rating: 7.5,
    type: 'movie',
    category: 'arabic',
    servers: [
        { id: 's1', name: 'سيرفر المشاهدة', url: 'https://www.youtube.com/embed/9tC3tXJq1sI' }
    ],
    addedAt: 1715100000000
  },
   {
    id: '5',
    title: 'Godzilla x Kong',
    description: 'يخوض غودزيلا وكونغ معركة ملحمية جديدة ضد تهديد هائل غير مكتشف مخبأ داخل عالمنا، يتحدى وجودهم ووجودنا.',
    posterUrl: 'https://image.tmdb.org/t/p/w500/tMefBSflR6PGQLv7WvFPpKLZkyk.jpg',
    backdropUrl: 'https://image.tmdb.org/t/p/original/j3Z3XktmWB1VqkS8i0Z9q5Ju44B.jpg',
    year: 2024,
    rating: 7.2,
    type: 'movie',
    category: 'foreign',
    servers: [
        { id: 's1', name: 'سيرفر 1', url: 'https://www.youtube.com/embed/lV1OOlGwExM' }
    ],
    addedAt: 1715200000000
  }
];
