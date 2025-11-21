"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import {
    LayoutDashboard,
    FileText,
    BookOpen,
    BarChart3,
    Settings,
    LogOut,
    Scale,
    Bell,
    Menu
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { ModeToggle } from "@/components/mode-toggle";
import { ChatWidget } from "@/components/chat-widget";

const sidebarItems = [
    { icon: LayoutDashboard, label: "Dashboard", href: "/dashboard" },
    { icon: FileText, label: "Case Repository", href: "/dashboard/cases" },
    { icon: BookOpen, label: "Species Briefings", href: "/dashboard/species" },
    { icon: BarChart3, label: "Analytics", href: "/dashboard/analytics" },
    { icon: Settings, label: "Settings", href: "/dashboard/settings" },
];

export default function DashboardLayout({
    children,
}: {
    children: React.ReactNode;
}) {
    const pathname = usePathname();

    return (
        <div className="flex min-h-screen bg-slate-50 dark:bg-slate-900 transition-colors duration-300">
            <ChatWidget />
            {/* Sidebar */}
            <aside className="fixed inset-y-0 left-0 z-50 w-64 border-r bg-slate-900 text-slate-100 hidden md:flex flex-col">
                <div className="flex h-16 items-center px-6 border-b border-slate-800">
                    <Scale className="h-6 w-6 text-yellow-500 mr-2" />
                    <span className="font-bold text-lg tracking-tight">JWM Repository</span>
                </div>

                <div className="flex-1 py-6 px-3 space-y-1">
                    {sidebarItems.map((item) => {
                        const isActive = pathname === item.href;
                        return (
                            <Link
                                key={item.href}
                                href={item.href}
                                className={cn(
                                    "flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium transition-colors",
                                    isActive
                                        ? "bg-yellow-500 text-slate-900"
                                        : "text-slate-400 hover:bg-slate-800 hover:text-white"
                                )}
                            >
                                <item.icon className="h-5 w-5" />
                                {item.label}
                            </Link>
                        );
                    })}
                </div>

                <div className="p-4 border-t border-slate-800">
                    <Link
                        href="/"
                        className="flex items-center gap-3 px-3 py-2.5 rounded-md text-sm font-medium text-slate-400 hover:bg-red-900/20 hover:text-red-400 transition-colors"
                    >
                        <LogOut className="h-5 w-5" />
                        Sign Out
                    </Link>
                </div>
            </aside>

            {/* Main Content */}
            <main className="flex-1 md:ml-64">
                <header className="sticky top-0 z-40 flex h-16 items-center justify-between border-b bg-white dark:bg-slate-950 px-6 shadow-sm transition-colors duration-300">
                    <div className="flex items-center gap-4">
                        <Button variant="ghost" size="icon" className="md:hidden">
                            <Menu className="h-5 w-5" />
                        </Button>
                        <h1 className="text-lg font-semibold text-slate-800 dark:text-slate-100">
                            {sidebarItems.find(i => i.href === pathname)?.label || "Dashboard"}
                        </h1>
                    </div>
                    <div className="flex items-center gap-4">
                        <ModeToggle />
                        <Button variant="ghost" size="icon">
                            <Bell className="h-5 w-5" />
                        </Button>
                        <div className="flex items-center gap-2 pl-2 border-l">
                            <div className="h-8 w-8 rounded-full bg-yellow-500/10 flex items-center justify-center text-yellow-600 font-bold border border-yellow-200">
                                MF
                            </div>
                            <div className="hidden sm:block text-sm text-right">
                                <p className="font-medium text-slate-900 dark:text-slate-100">Mohd Fildza</p>
                                <p className="text-xs text-slate-500 dark:text-slate-400">Senior Prosecutor</p>
                            </div>
                        </div>
                    </div>
                </header>
                <div className="p-6">
                    {children}
                </div>
            </main>
        </div>
    );
}
