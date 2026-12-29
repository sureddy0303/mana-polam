import {
  LayoutDashboard,
  Sprout,
  ListChecks,
  BookOpen,
  GraduationCap,
  MessagesSquare,
  Tractor,
  CloudSun,
  Wheat,
  UserRound,
  CircleHelp,
  Droplets,
  Wallet,
  Store,
  TrendingUp,
  PieChart,
  Leaf,
  Bug,
  ShieldCheck,
  Bot,
  Users,
  ShoppingCart,
  Menu,
} from "lucide-react";

/* =====================================================================
   LEVEL CONFIG - the ONE place that decides what each level can see.
   Sidebar, mobile bottom bar, header search, footer strip, "More" page
   and the page guard in ManaPolam.jsx all read from here.

   Item format: [label, pageId, Icon]
   Page ids are the ones handled by renderPage() in ManaPolam.jsx.
   ===================================================================== */

export const LEVELS = {
  beginner: {
    id: "beginner",
    label: "Beginner",
    emoji: "🌱",
    tagline: "Simple steps, one day at a time",
    teluguTag: "ఒక్కో అడుగు, ఒక్కో రోజు",
    groups: [
      {
        title: "Start here",
        items: [
          ["Home", "home", LayoutDashboard],
          ["My Farming Journey", "journey", Sprout],
          ["Today's Tasks", "calendar", ListChecks],
        ],
      },
      {
        title: "Learn & grow",
        items: [
          ["Crop Guide", "crops", BookOpen],
          ["Learning Centre", "learning", GraduationCap],
          ["Ask an Expert", "community", MessagesSquare],
        ],
      },
      {
        title: "My farm",
        items: [
          ["My Farm", "farms", Tractor],
          ["Weather", "weather", CloudSun],
          ["Harvest & Selling", "harvest", Wheat],
        ],
      },
      {
        title: "Account",
        items: [
          ["My Profile", "profile", UserRound],
          ["Help & Support", "contact", CircleHelp],
        ],
      },
    ],
    bottom: [
      ["Home", "home", LayoutDashboard],
      ["Journey", "journey", Sprout],
      ["Tasks", "calendar", ListChecks],
      ["Learn", "learning", GraduationCap],
    ],
  },

  intermediate: {
    id: "intermediate",
    label: "Intermediate",
    emoji: "🧑🏽‍🌾",
    tagline: "Plan your season with confidence",
    teluguTag: "నమ్మకంగా సీజన్ ప్లాన్ చేయండి",
    groups: [
      {
        title: "Overview",
        items: [
          ["Dashboard", "home", LayoutDashboard],
          ["Farming Journey", "journey", Sprout],
          ["Crop Calendar & Tasks", "calendar", ListChecks],
        ],
      },
      {
        title: "Farm operations",
        items: [
          ["My Farms", "farms", Tractor],
          ["Crop Planner", "crops", BookOpen],
          ["Irrigation & Water", "irrigation", Droplets],
          ["Inventory", "inventory", Store],
          ["Weather", "weather", CloudSun],
          ["Organic Farming", "organic", Leaf],
        ],
      },
      {
        title: "Money & markets",
        items: [
          ["Expenses & Finance", "finance", Wallet],
          ["Harvest & Selling", "harvest", Wheat],
          ["Mandi Prices", "market", TrendingUp],
          ["Profit & Loss", "reports", PieChart],
        ],
      },
      {
        title: "Account",
        items: [
          ["My Profile", "profile", UserRound],
          ["Help & Support", "contact", CircleHelp],
        ],
      },
    ],
    bottom: [
      ["Home", "home", LayoutDashboard],
      ["Farms", "farms", Tractor],
      ["Tasks", "calendar", ListChecks],
      ["Finance", "finance", Wallet],
    ],
  },

  expert: {
    id: "expert",
    label: "Expert",
    emoji: "🧑🏽‍🔬",
    tagline: "Deeper insights for better decisions",
    teluguTag: "మెరుగైన నిర్ణయాల కోసం లోతైన విశ్లేషణ",
    groups: [
      {
        title: "Command centre",
        items: [
          ["Command Centre", "home", LayoutDashboard],
          ["Analytics & P&L", "reports", PieChart],
          ["AI Assistant", "assistant", Bot],
          ["Pest & Disease (AI)", "health", Bug],
        ],
      },
      {
        title: "Production",
        items: [
          ["Farm Portfolio", "farms", Tractor],
          ["Crop Planner", "crops", BookOpen],
          ["Farming Journey", "journey", Sprout],
          ["Crop Calendar & Tasks", "calendar", ListChecks],
          ["Irrigation & Soil", "irrigation", Droplets],
          ["Organic Farming", "organic", Leaf],
          ["Weather", "weather", CloudSun],
        ],
      },
      {
        title: "Finance & markets",
        items: [
          ["Expenses & Finance", "finance", Wallet],
          ["Harvest & Sales", "harvest", Wheat],
          ["Mandi Prices", "market", TrendingUp],
          ["Marketplace", "marketplace", ShoppingCart],
          ["Inventory", "inventory", Store],
        ],
      },
      {
        title: "Network",
        items: [
          ["Government Schemes", "schemes", ShieldCheck],
          ["Community & Experts", "community", Users],
        ],
      },
      {
        title: "Account",
        items: [
          ["My Profile", "profile", UserRound],
          ["Help & Support", "contact", CircleHelp],
        ],
      },
    ],
    bottom: [
      ["Command", "home", LayoutDashboard],
      ["Analytics", "reports", PieChart],
      ["Crop Health", "health", Bug],
      ["AI", "assistant", Bot],
    ],
  },
};

export const LEVEL_IDS = ["beginner", "intermediate", "expert"];

export const getLevel = (id) => LEVELS[id] || LEVELS.beginner;

/* Icon used by the mobile "More" tab */
export const MoreIcon = Menu;

/* Pages every level may open (reached from profile, header menu, etc.) */
export const ALWAYS_ALLOWED = ["home", "profile", "settings", "contact", "more"];

/* Flat list of [label, id, Icon] for one level */
export const levelItems = (levelId) =>
  getLevel(levelId).groups.flatMap((g) => g.items);

export const allowedPages = (levelId) => [
  ...new Set([...levelItems(levelId).map((i) => i[1]), ...ALWAYS_ALLOWED]),
];

export const canOpen = (levelId, pageId) => allowedPages(levelId).includes(pageId);

/* Lowest level that can open a page, used for the friendly "locked" message */
export const lowestLevelFor = (pageId) =>
  LEVEL_IDS.find((l) => canOpen(l, pageId)) || "expert";

/* Footer feature strip: candidate shortcuts, filtered per level */
const FOOTER_CANDIDATES = [
  { title: "Farm Management", sub: "Manage Your Farms", icon: Tractor, page: "farms" },
  { title: "Weather Updates", sub: "Real-time Forecasts", icon: CloudSun, page: "weather" },
  { title: "Mandi Prices", sub: "Govt. API Integration", icon: TrendingUp, page: "market" },
  { title: "Tasks & Reminders", sub: "Stay on Track", icon: ListChecks, page: "calendar" },
  { title: "Expenses & Harvest", sub: "Track Your Progress", icon: Wallet, page: "finance" },
  { title: "Profit & Loss", sub: "Grow Your Business", icon: PieChart, page: "reports" },
  { title: "Organic Farming", sub: "Healthy Soil, Healthy Future", icon: Leaf, page: "organic" },
  { title: "Learning Centre", sub: "Learn Step by Step", icon: GraduationCap, page: "learning" },
  { title: "Crop Health", sub: "AI Pest & Disease Help", icon: Bug, page: "health" },
  { title: "Expert Support", sub: "Get Expert Advice", icon: MessagesSquare, page: "community" },
];

export const footerFeatures = (levelId) =>
  FOOTER_CANDIDATES.filter((f) => canOpen(levelId, f.page)).slice(0, 8);
