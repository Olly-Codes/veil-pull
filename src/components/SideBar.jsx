import { NavLink } from "react-router";

const SideBar = () => {
    return (
        <aside className="sidebar-content">
            <div className="logo-wrapper">
                <p>
                    <span className="logo-icon"></span>
                    Veils
                </p>
            </div>
            <div className="events-wrapper">
                <ul className="thumb-list">
                    <li className="tab-thumb">
                        <NavLink className="nav-link" to="/">
                            <span className="nav-link-pin">Standard</span>
                        </NavLink>
                    </li>
                    <li className="tab-thumb">
                        <NavLink className="nav-link" to="/featured-banner">
                            <span className="nav-link-pin">Event</span>
                        </NavLink>
                    </li>
                    <li className="tab-thumb">
                        <NavLink className="nav-link" to="/weapon-banner">
                            <span className="nav-link-pin">Event</span>
                        </NavLink>
                    </li>
                </ul>
            </div>
        </aside>
    );
};

export default SideBar;