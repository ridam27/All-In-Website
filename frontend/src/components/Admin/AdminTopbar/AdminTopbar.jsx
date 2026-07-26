"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { usePathname } from "next/navigation";
import { FiMenu } from "react-icons/fi";

import { getCurrentUser } from "@/services/authService";

import "./AdminTopbar.css";

const PAGE_DETAILS = {
    "/admin/dashboard": {
        title: "Dashboard",
        subtitle: "Overview of your admin panel",
    },

    "/admin/profiles": {
        title: "Profiles",
        subtitle: "Manage NFC profiles",
    },

    "/admin/profiles/new": {
        title: "Create Profile",
        subtitle: "Create a new public profile",
    },

    "/admin/settings": {
        title: "Settings",
        subtitle: "Application preferences",
    },
};

export default function AdminTopbar({
    onMenuClick,
}) {
    const pathname = usePathname();

    const [user, setUser] = useState(null);

    useEffect(() => {
        async function loadUser() {
            try {
                const currentUser = await getCurrentUser();
                setUser(currentUser);
            } catch {
                setUser(null);
            }
        }

        loadUser();
    }, []);

    const page = useMemo(() => {
        if (
            pathname.startsWith("/admin/profiles/") &&
            pathname !== "/admin/profiles/new"
        ) {
            return {
                title: "Edit Profile",
                subtitle: "Update profile information",
            };
        }

        return (
            PAGE_DETAILS[pathname] || {
                title: "Admin Panel",
                subtitle: "Manage your application",
            }
        );
    }, [pathname]);

    const email =
        user?.email ||
        "Administrator";

    const fullName =
        user?.user_metadata?.full_name ||
        user?.user_metadata?.name ||
        email.split("@")[0];

    const avatar =
        fullName
            ?.trim()
            ?.charAt(0)
            ?.toUpperCase() || "A";

    return (
        <header className="admin-topbar">

            <div className="admin-topbar__left">

                <button
                    type="button"
                    className="admin-topbar__menu"
                    onClick={onMenuClick}
                    aria-label="Open menu"
                >
                    <FiMenu />
                </button>

                <div>
                    <h1>{page.title}</h1>
                    <p>{page.subtitle}</p>
                </div>

            </div>

            <div className="admin-topbar__right">

                <Link
                    href="/admin/settings"
                    className="admin-user"
                >
                    <div className="admin-user__avatar">
                        {avatar}
                    </div>

                    <div className="admin-user__info">
                        <strong>{fullName}</strong>
                        <span>{email}</span>
                    </div>
                </Link>

            </div>

        </header>
    );
}