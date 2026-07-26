"use client";

import { useEffect, useState } from "react";

import AdminSidebar from "@/components/Admin/AdminSidebar/AdminSidebar";
import AdminTopbar from "@/components/Admin/AdminTopbar/AdminTopbar";

import { getCurrentUser } from "@/services/authService";

import "./AdminLayout.css";

export default function AdminLayout({ children }) {
    const [admin, setAdmin] = useState(null);

    useEffect(() => {
        async function loadAdmin() {
            try {
                const user = await getCurrentUser();

                if (!user) return;

                setAdmin({
                    id: user.id,
                    email: user.email,
                    name:
                        user.user_metadata?.full_name ||
                        user.user_metadata?.name ||
                        "",
                });
            } catch (error) {
                console.error("Unable to load admin:", error);
            }
        }

        loadAdmin();
    }, []);

    return (
        <div className="admin-layout">
            <AdminSidebar admin={admin} />

            <div className="admin-main">
                <AdminTopbar admin={admin} />

                <main className="admin-content">
                    {children}
                </main>
            </div>
        </div>
    );
}