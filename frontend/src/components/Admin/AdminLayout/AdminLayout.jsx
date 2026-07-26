"use client";

import { useEffect, useState } from "react";

import AdminSidebar from "@/components/Admin/AdminSidebar/AdminSidebar";
import AdminTopbar from "@/components/Admin/AdminTopbar/AdminTopbar";

import "./AdminLayout.css";

export default function AdminLayout({ children }) {
    const [sidebarOpen, setSidebarOpen] = useState(false);

    useEffect(() => {
        function handleResize() {
            if (window.innerWidth >= 992) {
                setSidebarOpen(false);
            }
        }

        window.addEventListener("resize", handleResize);

        return () => {
            window.removeEventListener("resize", handleResize);
        };
    }, []);

    useEffect(() => {
        if (window.innerWidth < 992) {
            document.body.style.overflow = sidebarOpen ? "hidden" : "";
        }

        return () => {
            document.body.style.overflow = "";
        };
    }, [sidebarOpen]);

    useEffect(() => {
        function handleEscape(event) {
            if (event.key === "Escape") {
                setSidebarOpen(false);
            }
        }

        window.addEventListener("keydown", handleEscape);

        return () => {
            window.removeEventListener("keydown", handleEscape);
        };
    }, []);

    return (
        <div className="admin-layout">
            {sidebarOpen && (
                <div
                    className="admin-layout__backdrop"
                    onClick={() => setSidebarOpen(false)}
                />
            )}

            <AdminSidebar
                isOpen={sidebarOpen}
                onClose={() => setSidebarOpen(false)}
            />

            <div className="admin-main">
                <AdminTopbar
                    onMenuClick={() => setSidebarOpen(true)}
                />

                <main className="admin-content">
                    {children}
                </main>
            </div>
        </div>
    );
}