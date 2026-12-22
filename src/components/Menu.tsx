import { NavLink } from "react-router-dom";
import navConfig, { type NavItem } from "../nav";
import { PATH_HOME } from "../routes";

const Items = ({ items, nested = false }: { items: NavItem[]; nested?: boolean }) => (
    <ul className={"nav flex-column" + (nested ? " app-sidebar-sub" : "")}>
        {items.map(({ name, url, children }) => (
            <li className="nav-item" key={url ?? name}>
                {url !== undefined ? (
                    <NavLink className="nav-link" end={url === PATH_HOME} to={url}>
                        {name}
                    </NavLink>
                ) : (
                    <div className="app-sidebar-group">{name}</div>
                )}
                {children && <Items items={children} nested />}
            </li>
        ))}
    </ul>
);

const Menu = () => (
    <nav className="app-sidebar">
        <Items items={navConfig.items} />
    </nav>
);

export default Menu;
