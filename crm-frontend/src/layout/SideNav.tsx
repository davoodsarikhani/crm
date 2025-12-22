import React from "react";
import { NavLink } from "react-router-dom";

import DashboardIcon from "@mui/icons-material/Dashboard";
import PeopleAltIcon from "@mui/icons-material/PeopleAlt";
import SupportAgentIcon from "@mui/icons-material/SupportAgent";
import LanIcon from "@mui/icons-material/Lan";
import HeadsetMicIcon from "@mui/icons-material/HeadsetMic";
import LibraryBooksIcon from "@mui/icons-material/LibraryBooks";
import DevicesOtherIcon from "@mui/icons-material/DevicesOther";
import AssessmentIcon from "@mui/icons-material/Assessment";

type MenuItem = {
    label: string;
    path: string;
    icon: React.ReactNode;
    exact?: boolean;
};

type MenuSection = {
    title: string;
    items: MenuItem[];
};

const sections: MenuSection[] = [
    {
        title: "هسته",
        items: [
            {
                label: "داشبورد",
                path: "/",
                icon: <DashboardIcon fontSize="inherit" />,
                exact: true,
            },
            {
                label: "مشتریان و حساب‌ها",
                path: "/customers",
                icon: <PeopleAltIcon fontSize="inherit" />,
            },
            {
                label: "اشتراک‌ها و خدمات",
                path: "/subscriptions",
                icon: <LanIcon fontSize="inherit" />,
            },
        ],
    },
    {
        title: "پشتیبانی",
        items: [
            {
                label: "تیکت‌ها و تعاملات",
                path: "/tickets",
                icon: <SupportAgentIcon fontSize="inherit" />,
            },
            {
                label: "مرکز تماس",
                path: "/contact-center",
                icon: <HeadsetMicIcon fontSize="inherit" />,
            },
        ],
    },
    {
        title: "کیفیت و دانش",
        items: [
            {
                label: "VoC و نظرسنجی",
                path: "/voc",
                icon: <AssessmentIcon fontSize="inherit" />,
            },
            {
                label: "مدیریت دانش",
                path: "/knowledge",
                icon: <LibraryBooksIcon fontSize="inherit" />,
            },
        ],
    },
    {
        title: "زیرساخت",
        items: [
            {
                label: "تجهیزات و دارایی‌ها",
                path: "/assets",
                icon: <DevicesOtherIcon fontSize="inherit" />,
            },
        ],
    },
];

const SideNav: React.FC = () => {
    return (
        <nav className="sidenav scroll-y-hidden">
            <div className="sidenav-logo">مشتری یار فوژان</div>

            {sections.map((section) => (
                <div className="sidenav-section" key={section.title}>
                    <div className="sidenav-section-title">{section.title}</div>
                    <ul className="sidenav-list">
                        {section.items.map((item) => (
                            <li key={item.path}>
                                <NavLink
                                    to={item.path}
                                    end={item.exact}
                                    className={({ isActive }) =>
                                        "sidenav-item" + (isActive ? " active" : "")
                                    }
                                >
                                    <span className="sidenav-item-icon">{item.icon}</span>
                                    <span className="sidenav-item-label">{item.label}</span>
                                </NavLink>
                            </li>
                        ))}
                    </ul>
                </div>
            ))}
        </nav>
    );
};

export default SideNav;
