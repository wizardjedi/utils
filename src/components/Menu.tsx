import { NavLink } from "react-router-dom";
import navConfig from "../nav";
import { PATH_HOME } from "../routes";

const Menu = () => (
    <nav className="app-sidebar">
        <ul className="nav flex-column">
            {navConfig.items.map(({ name, url }) => (
                <li className="nav-item" key={url}>
                    <NavLink className="nav-link" end={url === PATH_HOME} to={url}>
                        {name}
                    </NavLink>
                </li>
            ))}
        </ul>
    </nav>
);

export default Menu;
