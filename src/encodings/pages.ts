import { PATH_ENCODING_CP1251, PATH_ENCODING_GSM, PATH_ENCODING_LATIN1, PATH_ENCODING_UCS2 } from "../routes";

/** A page of the Encodings section: the route, the charset of js-smpp and what to tell about it. */
export interface EncodingPageConfig {
    slug: string;
    path: string;
    /** `id` in `CHARSETS` of js-smpp. */
    charsetId: string;
    menuTitle: string;
    title: string;
    description: string;
    /** Highlights the lower half of the table as another encoding (ASCII / IA5 in ISO-8859-1). */
    lowerHalf?: { size: number; title: string };
}

export const ENCODING_PAGES: readonly EncodingPageConfig[] = [
    {
        slug: "gsm",
        path: PATH_ENCODING_GSM,
        charsetId: "gsm",
        menuTitle: "GSM 03.38",
        title: "GSM 03.38 (GSM 7-bit default alphabet)",
        description:
            "Основной набор из 128 позиций и таблица расширения: символ расширения передаётся двумя байтами, ESC (0x1B) и код. " +
            "Показаны базовая таблица и расширение по умолчанию; национальные таблицы (locking / single shift) не входят в раздел.",
    },
    {
        slug: "latin1",
        path: PATH_ENCODING_LATIN1,
        charsetId: "latin1",
        menuTitle: "ASCII / Latin-1",
        title: "ISO-8859-1 (Latin-1), он же ASCII / IA5 в нижней половине",
        description:
            "SMPP data_coding 3 — ISO-8859-1, 256 позиций. Позиции 0x00–0x7F совпадают с ASCII, который SMPP называет IA5 (data_coding 1). " +
            "Позиции 0x80–0x9F — управляющие символы C1, а не печатные знаки windows-1252.",
        lowerHalf: { size: 0x80, title: "ASCII / IA5" },
    },
    {
        slug: "cp1251",
        path: PATH_ENCODING_CP1251,
        charsetId: "cp1251",
        menuTitle: "Windows-1251",
        title: "Windows-1251 (cp1251)",
        description:
            "Однобайтовая кириллическая кодировка, 256 позиций; позиция 0x98 не определена. Стандартного значения data_coding для неё в SMPP 3.4 нет.",
    },
    {
        slug: "ucs2",
        path: PATH_ENCODING_UCS2,
        charsetId: "ucs2be",
        menuTitle: "UCS2-BE",
        title: "UCS-2 BE",
        description:
            "Два байта на символ, старший первым (SMPP data_coding 8). Таблица разбита на 256 planes по 256 кодовых точек: plane — это старший байт. " +
            "Символ вне BMP (эмодзи) передаётся суррогатной парой UTF-16, то есть четырьмя байтами.",
    },
];

export const findEncodingPage = (slug: string | undefined): EncodingPageConfig | undefined =>
    ENCODING_PAGES.find((page) => page.slug === slug);
