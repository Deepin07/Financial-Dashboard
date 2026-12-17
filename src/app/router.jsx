import { createBrowserRouter } from "react-router-dom";
import DashboardPage from "../features/dashboard/pages/DashboardPage";
import TransactionsPage from "../features/transactions/pages/TransactionsPage"
import SettingsPage from "../features/settings/pages/SettingsPage"
import AnalyticsPage from "../features/analytics/pages/AnalyticsPage"
import BudgetsPage from "../features/budgets/pages/BudgetsPage";
import MainLayout from "../components/layout/MainLayout";

export const router = createBrowserRouter([
    {
        element: <MainLayout />,
        children: [
            { path: "/", element: <DashboardPage /> },
            { path: "/transactions", element: <TransactionsPage /> },
            { path: "/settings", element: <SettingsPage /> },
            { path: "/analytics", element: <AnalyticsPage /> },
            { path: "/budgets", element: <BudgetsPage /> },
        ]
    }
])