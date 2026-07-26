# All-In-Demo-Website

"use client";

import { useMemo } from "react";
import { usePathname, useRouter } from "next/navigation";

import "./AdminTopbar.css";

const PAGE_META = {
    dashboard: {
        title: "Dashboard",
        subtitle: "Overview of your All In Cards demo",
    },
    profiles: {
        title: "Profiles",
        subtitle: "Create and manage digital profiles",
    },
    settings: {
        title: "Settings",
        subtitle: "Manage administrator preferences",
    },
};

export default function AdminTopbar({ admin }) {
    const pathname = usePathname();
    const router = useRouter();

    const page = useMemo(() => {
        if (pathname.startsWith("/admin/profiles")) {
            return PAGE_META.profiles;
        }

        if (pathname.startsWith("/admin/settings")) {
            return PAGE_META.settings;
        }

        return PAGE_META.dashboard;
    }, [pathname]);

    const initials = useMemo(() => {
        const source =
            admin?.name ||
            admin?.email ||
            "A";

        return source.charAt(0).toUpperCase();
    }, [admin]);

    return (
        <header className="admin-topbar">
            <div className="admin-topbar__left">
                <h1>{page.title}</h1>
                <p>{page.subtitle}</p>
            </div>

            <div className="admin-topbar__right">
                <button
                    type="button"
                    className="admin-user"
                    onClick={() => router.push("/admin/settings")}
                >
                    <div className="admin-user__avatar">
                        {initials}
                    </div>

                    <div className="admin-user__info">
                        <strong>
                            {admin?.name || admin?.email?.split("@")[0] || "Administrator"}
                        </strong>

                        <span>
                            {admin?.email || ""}
                        </span>
                    </div>
                </button>
            </div>
        </header>
    );
}