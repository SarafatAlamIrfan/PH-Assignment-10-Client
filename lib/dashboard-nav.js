import {
  FiBarChart2,
  FiBookmark,
  FiBriefcase,
  FiCreditCard,
  FiFileText,
  FiGrid,
  FiHome,
  FiInbox,
  FiPlusSquare,
  FiSearch,
  FiStar,
  FiUser,
  FiUsers,
} from "react-icons/fi";

export const dashboardNav = {
  founder: [
    { name: "Overview", href: "/dashboard/founder", icon: FiGrid },
    { name: "My Startup", href: "/dashboard/founder/startup", icon: FiHome },
    { name: "Add Opportunity", href: "/dashboard/founder/opportunities/new", icon: FiPlusSquare },
    { name: "Manage Opportunities", href: "/dashboard/founder/opportunities", icon: FiBriefcase },
    { name: "Applications", href: "/dashboard/founder/applications", icon: FiInbox },
    { name: "Premium", href: "/dashboard/founder/premium", icon: FiStar },
  ],
  collaborator: [
    { name: "Overview", href: "/dashboard/collaborator", icon: FiGrid },
    { name: "My Applications", href: "/dashboard/collaborator/applications", icon: FiFileText },
    { name: "Saved Startups", href: "/dashboard/collaborator/saved", icon: FiBookmark },
    { name: "Browse Opportunities", href: "/opportunities", icon: FiSearch },
  ],
  admin: [
    { name: "Overview", href: "/dashboard/admin", icon: FiBarChart2 },
    { name: "Manage Users", href: "/dashboard/admin/users", icon: FiUsers },
    { name: "Manage Startups", href: "/dashboard/admin/startups", icon: FiHome },
    { name: "Transactions", href: "/dashboard/admin/transactions", icon: FiCreditCard },
  ],
};

export const profileLink = { name: "Profile", href: "/dashboard/profile", icon: FiUser };
