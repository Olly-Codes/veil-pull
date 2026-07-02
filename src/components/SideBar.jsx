import { NavLink } from "react-router";

const SideBar = () => {
    return (
        <aside className="sidebar-content">
            <div className="events-wrapper">
                <ul>
                    <li>
                        <NavLink className="nav-link" to="/">Click me</NavLink>
                    </li>
                    <li>
                        <NavLink className="nav-link" to="/featured-veil">Click me too</NavLink>
                    </li>
                    <li>
                        <NavLink className="nav-link" to="/weapon-veil">Click me as well</NavLink>
                    </li>
                </ul>
            </div>
        </aside>
    );
};

export default SideBar;