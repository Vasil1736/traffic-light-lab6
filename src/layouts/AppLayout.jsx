
import { NavLink, Outlet } from "react-router";

function AppLayout() {
    return (
        <div className="app">
            <nav className="navigation">
                <NavLink to="/">Головна</NavLink>
                <NavLink to="/traffic-light">Світлофор</NavLink>
                <NavLink to="/stats">Статистика</NavLink>
            </nav>

            <main>
                <Outlet />
            </main>
        </div>
    );
}

export default AppLayout;
