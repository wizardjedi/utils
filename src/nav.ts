import { ENCODING_PAGES } from "./encodings/pages";
import * as ROUTES from "./routes";

/** An item of the menu: a link (`url`) or a group (`children`, always open). */
export interface NavItem {
    name: string;
    url?: string;
    children?: NavItem[];
}

const navConfig: { items: NavItem[] } = {
    items: [
        { name: "Главная", url: ROUTES.PATH_HOME },
        { name: "Hex-dump", url: ROUTES.PATH_HEX_DUMP },
        { name: "Smpp decoder", url: ROUTES.PATH_SMPP_DECODE },
        {
            name: "Encodings",
            children: ENCODING_PAGES.map(({ menuTitle, path }) => ({ name: menuTitle, url: path })),
        },
    ],
};

export default navConfig;
