import { NavLink } from "react-router-dom";

import {
    ArrowLeftRight,
    ChartPie,
    LayoutDashboard,
    Settings,
    Wallet,
} from "lucide-react";

const navItems = [
    { to: "/", label: "Dashboard", icon: LayoutDashboard },
    { to: "/transactions", label: "Transactions", icon: ArrowLeftRight },
    { to: "/budgets", label: "Budgets", icon: Wallet },
    { to: "/analytics", label: "Analytics", icon: ChartPie },
    { to: "/settings", label: "Settings", icon: Settings },

]

function Sidebar() {
    return (
        <aside className="w-60 border-r border-line-soft p-4 bg-shell">
            <nav className="flex flex-col gap-1">
                {navItems.map((item) => (
                    <NavLink
                        key={item.to}
                        to={item.to}
                        end={item.to === "/"}
                        className={({ isActive }) =>
                            `flex items-center gap-3 min-h-11 rounded-full px-4 text-sm font-medium ${isActive
                                ? "bg-white text-ink"
                                : "text-secondary hover:bg-raised"
                            }`
                        }
                    >
                        <item.icon size={20} aria-hidden="true" />
                        {item.label}
                    </NavLink>
                ))}
            </nav>
        </aside >
    )
}

export default Sidebar