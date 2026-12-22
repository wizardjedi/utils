import { Link } from "react-router-dom";
import { PATH_ENCODING_GSM, PATH_HEX_DUMP, PATH_SMPP_DECODE } from "../routes";

const SECTIONS: [string, string, string][] = [
    [PATH_SMPP_DECODE, "Smpp decoder", "Разбор SMPP PDU по полям: подсветка в hex, проверка длины, примеры пакетов, экспорт в JSON и PCAP."],
    [PATH_HEX_DUMP, "Hex-dump", "Разбор hex-дампа (чистый hex, Wireshark, tcpdump -X) и выгрузка данных в код на разных языках."],
    [PATH_ENCODING_GSM, "Encodings", "Таблицы символов GSM 03.38, Latin-1, CP1251 и UCS-2, карточка символа и проверка текста."],
];

const HomePage = () => (
    <div>
        <h1 className="h3">Utils</h1>
        <p className="lead">Набор утилит для анализа и изучения: протоколов, бинарных данных и кодировок.</p>
        <p>Всё работает прямо в браузере, введённые данные никуда не отправляются.</p>
        <ul className="list-unstyled">
            {SECTIONS.map(([url, name, description]) => (
                <li key={url} className="mb-2">
                    <Link to={url}>{name}</Link> — {description}
                </li>
            ))}
        </ul>
    </div>
);

export default HomePage;
