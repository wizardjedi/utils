import * as ROUTES from "./routes";

export interface NavItem {
    name: string;
    url: string;
}

const navConfig: { items: NavItem[] } = {
    items: [
        { name: "Главная", url: ROUTES.PATH_HOME },
        { name: "Hex-dump", url: ROUTES.PATH_HEX_DUMP },
        { name: "Smpp decoder", url: ROUTES.PATH_SMPP_DECODE },
        { name: "Encodings", url: ROUTES.PATH_ENCODING },
    ],
};

export default navConfig;
