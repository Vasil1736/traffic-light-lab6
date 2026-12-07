
import { NavLink, Outlet } from "react-router";

function AppLayout() {
    return (
        <div className="min-h-screen bg-base-200">
            <div className="navbar bg-base-100 shadow-sm px-4">
                <div className="navbar-start">
                    <span className="text-xl font-bold">
                        Traffic Light
                    </span>
                </div>

                <div className="navbar-end">
                    <nav className="flex gap-2">
                        <NavLink
                            to="/"
                            end
                            className={({ isActive }) =>
                                `btn btn-sm ${isActive ? "btn-primary" : "btn-ghost"}`
                            }
                        >
                            Головна
                        </NavLink>

                        <NavLink
                            to="/traffic-light"
                            className={({ isActive }) =>
                                `btn btn-sm ${isActive ? "btn-primary" : "btn-ghost"}`
                            }
                        >
                            Світлофор
                        </NavLink>

                        <NavLink
                            to="/stats"
                            className={({ isActive }) =>
                                `btn btn-sm ${isActive ? "btn-primary" : "btn-ghost"}`
                            }
                        >
                            Статистика
                        </NavLink>
                    </nav>
                </div>
            </div>

            <main className="max-w-6xl mx-auto p-4 sm:p-6">
                <Outlet />
            </main>
        </div>
    );
}

export default AppLayout;
