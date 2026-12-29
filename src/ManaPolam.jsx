import React, { lazy, Suspense, useEffect, useMemo, useState } from "react";
import { Menu } from "lucide-react";
import "./mana-polam.css";
import Sidebar from "./components/Sidebar.jsx";
import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";
import RecordModal from "./components/RecordModal.jsx";
import {
  cropCatalog,
  taskSeed,
  defaultFarmer,
  read,
} from "./data/manaPolamData.js";
import WelcomeScreen from "./screens/onboarding/WelcomeScreen.jsx";
import LanguageScreen from "./screens/onboarding/LanguageScreen.jsx";
import AuthScreen from "./screens/onboarding/AuthScreen.jsx";
import LevelScreen from "./screens/onboarding/LevelScreen.jsx";
import FarmScreen from "./screens/onboarding/FarmScreen.jsx";
import IrrigationSetupScreen from "./screens/onboarding/IrrigationSetupScreen.jsx";
import SelectCropScreen from "./screens/onboarding/SelectCropScreen.jsx";
import CropDetailsScreen from "./screens/onboarding/CropDetailsScreen.jsx";
import Dashboard from "./shared/pages/Dashboard.jsx";
import LevelLocked from "./shared/pages/LevelLocked.jsx";
import { getLevel, canOpen } from "./levels/levelConfig.js";
import "./mockup-theme.css";
import "./levels-theme.css";
import "./farm-theme.css";
import { setLanguage, useT } from "./i18n.js";
import { STEPS } from "./data/farmData.js";
import { PageFlow } from "./components/FarmExtras.jsx";

// Pages load on demand so the first screen is small and fast.
const CropJourney = lazy(() => import("./shared/pages/CropJourney.jsx"));
const FeatureHub = lazy(() => import("./shared/pages/FeatureHub.jsx"));
const MorePage = lazy(() => import("./shared/pages/MorePage.jsx"));
const CropRecords = lazy(() => import("./shared/pages/CropRecords.jsx"));
const FarmTasks = lazy(() => import("./shared/pages/Farmtasks.jsx"));
const Expenses = lazy(() => import("./shared/pages/Expenses.jsx"));
const HarvestSales = lazy(() => import("./shared/pages/HarvestSales.jsx"));
const MyFarms = lazy(() => import("./shared/pages/Myfarms.jsx"));
const SoilIrrigation = lazy(() => import("./shared/pages/SoilIrrigation.jsx"));
const HealthPage = lazy(() => import("./shared/pages/HealthPage.jsx"));
const MarketPrices = lazy(() => import("./shared/pages/MarketPrices.jsx"));
const Analytics = lazy(() => import("./shared/pages/Analytics.jsx"));
const AssistantPage = lazy(() => import("./shared/pages/AssistantPage.jsx"));
const LearningPage = lazy(() => import("./shared/pages/LearningPage.jsx"));
const ProfilePage = lazy(() => import("./shared/pages/ProfilePage.jsx"));
const SettingsPage = lazy(() => import("./shared/pages/SettingsPage.jsx"));
const Inventory = lazy(() => import("./shared/pages/Inventory.jsx"));
const InfoPage = lazy(() => import("./shared/pages/InfoPage.jsx"));
const WeatherPage = lazy(() => import("./shared/pages/WeatherPage.jsx"));
const OrganicFarming = lazy(() => import("./shared/pages/OrganicFarming.jsx"));
const CommunityPage = lazy(() => import("./shared/pages/CommunityPage.jsx"));
const Marketplace = lazy(() => import("./shared/pages/Marketplace.jsx"));
const PageLoading = () => (
  <section className="mp-card"><p>Loading…</p></section>
);

// Save one value to localStorage only when that value changes.
function usePersist(key, value) {
  useEffect(() => {
    try {
      localStorage.setItem("mp_" + key, JSON.stringify(value));
    } catch {
      /* storage full or blocked: app keeps working for this session */
    }
  }, [key, value]);
}

const seedCrop = (fm) => ({
  id: "seed-crop",
  name: fm.crop,
  variety: fm.variety || "",
  area: Number(fm.cropArea || fm.area) || 1,
  sowing: fm.sowing || "",
  expected: "",
  stage: "Vegetative",
  status: "Healthy",
  notes: "",
});

export default function ManaPolam() {
  const t = useT();
  const [screen, setScreen] = useState(
    read("session", null) ? "dashboard" : "welcome",
  );
  const [farmer, setFarmer] = useState(() => read("farmer", defaultFarmer));
  const [level, setLevel] = useState(
    () => read("farmer", defaultFarmer).level || "beginner",
  );
  const [crop, setCrop] = useState(
    () =>
      cropCatalog.find((c) => c.name === read("farmer", defaultFarmer).crop) ||
      cropCatalog[0],
  );
  const [page, setPage] = useState("home"),
    [pageHistory, setPageHistory] = useState([]),
    [tab, setTab] = useState("Overview"),
    [stageTab, setStageTab] = useState("Guide");
  // null = no stage opened yet (details open only after the farmer taps a stage)
  const [selectedStage, setSelectedStage] = useState(null),
    [done, setDone] = useState(() => read("done2", []));
  const [tasks, setTasks] = useState(() =>
    read(
      "tasks",
      taskSeed.map((name, i) => ({ name, done: i === 2 })),
    ),
  );
  const [expenses, setExpenses] = useState(() =>
    read("expenses", [
      { id: 1, name: "Seeds & nursery", amount: 8000, date: "2026-06-10" },
      {
        id: 2,
        name: "Fertilizers & inputs",
        amount: 12000,
        date: "2026-07-01",
      },
      { id: 3, name: "Labour", amount: 10000, date: "2026-07-12" },
    ]),
  );
  const [harvests, setHarvests] = useState(() => read("harvests", []));
  const [sales, setSales] = useState(() => read("sales", []));
  const [inventory, setInventory] = useState(() => read("inventory", []));
  const [offers, setOffers] = useState(() => read("offers", []));
  const [assistantAnswer, setAssistantAnswer] = useState("");
  const [settings, setSettings] = useState(() =>
    read("settings", {
      language: "తెలుగు",
      notifications: true,
      units: "Acres",
      theme: "Light",
    }),
  );
  const [form, setForm] = useState({}),
    [modal, setModal] = useState(""),
    [toast, setToast] = useState(""),
    [search, setSearch] = useState(""),
    [menu, setMenu] = useState(false),
    [sidebarOpen, setSidebarOpen] = useState(false),
    [lang, setLang] = useState("తెలుగు");
  const [showPassword, setShowPassword] = useState(false);
  const notify = (m) => {
    setToast(m);
    window.clearTimeout(notify.timer);
    notify.timer = window.setTimeout(() => setToast(""), 2400);
  };
  // Multi-farm records are stored separately from the farmer profile.
  // This ONE list is shared by the My Farms page and the Dashboard.
  const [farms, setFarmsRaw] = useState(() =>
    read("farms", [
      {
        id: "default-farm",
        farm: defaultFarmer.farm,
        location: defaultFarmer.location,
        area: Number(defaultFarmer.area),
        soil: defaultFarmer.soil,
        irrigation: defaultFarmer.irrigation,
        water: defaultFarmer.water,
        status: "Active",
      },
    ]).map((f) =>
      Array.isArray(f.crops)
        ? f
        : {
            ...f,
            crops:
              f.id === "default-farm" && read("farmer", defaultFarmer).crop
                ? [seedCrop(read("farmer", defaultFarmer))]
                : [],
          },
    ),
  );
  const setFarms = setFarmsRaw;
  const [questions, setQuestions] = useState(() =>
    read("questions", [
      {
        id: 1,
        sample: true,
        author: "Ramesh Farmer",
        at: Date.now() - 2 * 3600 * 1000,
        text: "How to control whiteflies in chilli crop? Any natural solutions?",
        answers: [],
      },
    ]),
  );
  useEffect(() => { setLanguage(lang); }, [lang]);
  usePersist("farmer", farmer);
  usePersist("done2", done);
  usePersist("tasks", tasks);
  usePersist("expenses", expenses);
  usePersist("harvests", harvests);
  usePersist("sales", sales);
  usePersist("inventory", inventory);
  usePersist("offers", offers);
  usePersist("settings", settings);
  usePersist("farms", farms);
  usePersist("questions", questions);
  const stages = useMemo(
    () =>
      STEPS.map((st, i) => ({
        name: st.n,
        status: done.includes(i)
          ? "completed"
          : i === Math.min(done.length, STEPS.length - 1)
            ? "active"
            : "upcoming",
        period: `Stage ${i + 1}`,
      })),
    [crop, done],
  );
  const progress = Math.round((done.length / stages.length) * 100),
    totalExpense = expenses.reduce((a, x) => a + Number(x.amount || 0), 0),
    revenue = sales.reduce((a, x) => a + Number(x.amount || 0), 0),
    profit = revenue - totalExpense;
  const cropNames = Array.from(
    new Set(farms.flatMap((f) => (f.crops || []).map((c) => c.name))),
  );
  const setF = (k, v) => setFarmer((old) => ({ ...old, [k]: v }));

  // Start the selected crop's existing CropJourney without changing the app layout.
  const startCropCultivation = (catalogCrop) => {
    const aliases = {
      Rice: "Paddy",
      Chilli: "Mirchi (Chilli)",
      "Bengal Gram": "Bengal Gram",
      "Red Gram": "Red Gram",
    };
    const matched = cropCatalog.find(
      (item) =>
        item.name.toLowerCase() ===
          (aliases[catalogCrop.name] || catalogCrop.name).toLowerCase() ||
        (catalogCrop.name === "Rice" && item.name === "Paddy") ||
        (catalogCrop.name === "Chilli" && item.name === "Mirchi (Chilli)"),
    );
    const defaultStages = [
      "Crop Selection & Planning",
      "Soil & Water Testing",
      "Land Preparation",
      "Seed / Planting Material Selection",
      "Nursery & Propagation",
      "Sowing / Transplanting",
      "Irrigation Management",
      "Fertilizer & Nutrient Management",
      "Weed Management",
      "Pest & Disease Management",
      "Crop Growth Monitoring",
      "Harvesting",
      "Post-Harvest & Marketing",
    ];
    const nextCrop = matched
      ? {
          ...matched,
          name: catalogCrop.name,
          te: catalogCrop.te,
          season: catalogCrop.seasons.split(", "),
          image: catalogCrop.image,
        }
      : {
          name: catalogCrop.name,
          te: catalogCrop.te,
          emoji: catalogCrop.icon || "🌱",
          varieties: [],
          season: catalogCrop.seasons.split(", "),
          stages: defaultStages,
          image: catalogCrop.image,
        };
    setCrop(nextCrop);
    setF("crop", catalogCrop.name);
    setF("variety", nextCrop.varieties?.[0] || "");
    setF("season", catalogCrop.seasons.split(", ")[0] || "");
    setDone([]);
    setSelectedStage(null);
    setStageTab("Guide");
    setTab("Overview");
    go("journey");
  };
  const enterApp = () => {
    if (screen === "cropDetails") {
      // finished onboarding: publish the farm + first crop to the farm list
      setFarms((cur) =>
        cur.map((f) =>
          f.id === "default-farm"
            ? {
                ...f,
                farm: farmer.farm,
                location: farmer.location,
                area: Number(farmer.area) || f.area,
                soil: farmer.soil,
                irrigation: farmer.irrigation,
                water: farmer.water,
                crops: [seedCrop(farmer)],
              }
            : f,
        ),
      );
    }
    localStorage.setItem("mp_session", "true");
    setScreen("dashboard");
    setPage("home");
  };
  const back = () => {
    if (modal) {
      setModal("");
      return;
    }
    if (screen === "dashboard") {
      setPage("home");
      return;
    }
    const prev = {
      language: "welcome",
      register: "language",
      login: "welcome",
      level: "register",
      farm: "level",
      irrigation: "farm",
      selectCrop: "irrigation",
      cropDetails: "selectCrop",
    };
    setScreen(prev[screen] || "welcome");
  };
  const logout = () => {
    localStorage.removeItem("mp_session");
    setScreen("welcome");
    setPage("home");
    setPageHistory([]);
    setMenu(false);
  };
  const selectedCrop =
    cropCatalog.find((c) => c.name === farmer.crop) || cropCatalog[0];
  const titleMap = {
    crops: "Crop Planner",
    journey: `${crop.name} Farming Journey`,
    calendar: "Crop Calendar",
    finance: "Expenses & Finance",
    irrigation: "Irrigation & Water",
    health: "Pest & Disease Help",
    market: "Market Prices & Selling",
    reports: "Profit & Loss Reports",
    assistant: "AgriVision AI Assistant",
    farms: "My Farm",
    learning: "Learning Centre",
    profile: "Farmer Profile",
    settings: "Profile Settings",
    harvest: "Harvest & Selling",
    inventory: "Farm Inventory",
    schemes: "Government Schemes",
    community: "Farmer Community",
    contact: "Help & Support",
    features: "All Farm Features",
    more: "More",
    weather: "Weather",
    organic: "Organic Farming",
    marketplace: "Marketplace",
  };
  const go = (id) => {
    if (!canOpen(level, id)) {
      notify(`That tool is not part of your ${getLevel(level).label} workspace`);
      return;
    }
    if (id !== page) setPageHistory((old) => [...old.slice(-19), page]);
    setPage(id);
    setTab("Overview");
    setMenu(false);
    setSidebarOpen(false);
    setSearch("");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };
  const goBackPage = () => {
    const previous = pageHistory[pageHistory.length - 1] || "home";
    setPageHistory((old) => old.slice(0, -1));
    setPage(previous);
    setTab("Overview");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Switching level rebuilds the sidebar/dashboard, so start again from Home.
  const changeLevel = (next) => {
    setLevel(next);
    setPage("home");
    setPageHistory([]);
    setTab("Overview");
    notify(`Switched to ${getLevel(next).label} workspace`);
  };

  const headerProps = {
    level,
    screen,
    menu,
    setMenu,
    setSidebarOpen,
    notify,
    go,
    farmer,
    onBack: back,
  };
  // Bound versions handed to AuthShell, which renders them as components.
  const HeaderBar = (props) => <Header {...headerProps} {...props} />;
  const FooterBar = () => (
    <Footer screen={screen} setScreen={setScreen} go={go} level={level} />
  );

  if (screen === "welcome")
    return (
      <WelcomeScreen
        screen={screen}
        setScreen={setScreen}
        Header={HeaderBar}
        Footer={FooterBar}
      />
    );
  if (screen === "language")
    return (
      <LanguageScreen
        screen={screen}
        setScreen={setScreen}
        lang={lang}
        setLang={setLang}
        Header={HeaderBar}
        Footer={FooterBar}
      />
    );
  if (screen === "register" || screen === "login")
    return (
      <AuthScreen
        screen={screen}
        setScreen={setScreen}
        farmer={farmer}
        form={form}
        setForm={setForm}
        showPassword={showPassword}
        setShowPassword={setShowPassword}
        notify={notify}
        setF={setF}
        enterApp={enterApp}
        Header={HeaderBar}
        Footer={FooterBar}
      />
    );
  if (screen === "level")
    return (
      <LevelScreen
        screen={screen}
        setScreen={setScreen}
        level={level}
        setLevel={setLevel}
        setF={setF}
        Header={HeaderBar}
        Footer={FooterBar}
      />
    );
  if (screen === "farm")
    return (
      <FarmScreen
        screen={screen}
        setScreen={setScreen}
        farmer={farmer}
        setF={setF}
        Header={HeaderBar}
        Footer={FooterBar}
      />
    );
  if (screen === "irrigation")
    return (
      <IrrigationSetupScreen
        screen={screen}
        setScreen={setScreen}
        farmer={farmer}
        setF={setF}
        Header={HeaderBar}
        Footer={FooterBar}
      />
    );
  if (screen === "selectCrop")
    return (
      <SelectCropScreen
        screen={screen}
        setScreen={setScreen}
        farmer={farmer}
        setCrop={setCrop}
        setF={setF}
        Header={HeaderBar}
        Footer={FooterBar}
      />
    );
  if (screen === "cropDetails")
    return (
      <CropDetailsScreen
        screen={screen}
        farmer={farmer}
        setCrop={setCrop}
        setF={setF}
        enterApp={enterApp}
        selectedCrop={selectedCrop}
        Header={HeaderBar}
        Footer={FooterBar}
      />
    );

  const renderPage = () => {
    if (!canOpen(level, page))
      return <LevelLocked level={level} pageId={page} go={go} />;
    if (page === "home")
      return (
        <Dashboard
          farms={farms}
          farmer={farmer}
          level={level}
          crop={crop}
          done={done}
          setDone={setDone}
          tasks={tasks}
          setTasks={setTasks}
          expenses={expenses}
          setForm={setForm}
          setModal={setModal}
          stages={stages}
          progress={progress}
          totalExpense={totalExpense}
          revenue={revenue}
          profit={profit}
          offers={offers}
          harvests={harvests}
          sales={sales}
          go={go}
        />
      );
    if (page === "weather")
      return <WeatherPage defaultCity={farmer.location} />;
    if (page === "organic") return <OrganicFarming />;
    if (page === "marketplace") return <Marketplace />;
    if (page === "community")
      return (
        <CommunityPage
          farmer={farmer}
          questions={questions}
          setQuestions={setQuestions}
          notify={notify}
        />
      );
    if (page === "journey")
      return (
        <CropJourney
          crop={crop}
          tab={tab}
          setTab={setTab}
          stageTab={stageTab}
          setStageTab={setStageTab}
          selectedStage={selectedStage}
          setSelectedStage={setSelectedStage}
          done={done}
          setDone={setDone}
          setForm={setForm}
          setModal={setModal}
          search={search}
          setSearch={setSearch}
          lang={lang}
          setLang={setLang}
          notify={notify}
          stages={stages}
          progress={progress}
          totalExpense={totalExpense}
          go={go}
          level={level}
        />
      );
    if (page === "features") return <FeatureHub go={go} level={level} />;
    if (page === "more") return <MorePage go={go} level={level} />;
    if (page === "crops")
      return <CropRecords onStartCultivation={startCropCultivation} />;
    if (page === "calendar")
      return (
        <FarmTasks
          tasks={tasks}
          setTasks={setTasks}
          setForm={setForm}
          setModal={setModal}
        />
      );
    if (page === "finance")
      return (
        <Expenses
          expenses={expenses}
          setExpenses={setExpenses}
          setForm={setForm}
          setModal={setModal}
          totalExpense={totalExpense}
          revenue={revenue}
          profit={profit}
        />
      );
    if (page === "harvest")
      return (
        <HarvestSales
          harvests={harvests}
          sales={sales}
          setHarvests={setHarvests}
          setSales={setSales}
          setForm={setForm}
          setModal={setModal}
        />
      );
    if (page === "farms")
      return <MyFarms farms={farms} setFarms={setFarms} notify={notify} />;
    if (page === "irrigation")
      return <SoilIrrigation farmer={farmer} notify={notify} setF={setF} />;
    if (page === "health") return <HealthPage notify={notify} />;
    if (page === "market")
      return (
        <MarketPrices
          offers={offers}
          setOffers={setOffers}
          form={form}
          setForm={setForm}
          notify={notify}
        />
      );
    if (page === "reports")
      return (
        <Analytics expenses={expenses} sales={sales} />
      );
    if (page === "assistant")
      return (
        <AssistantPage
          assistantAnswer={assistantAnswer}
          setAssistantAnswer={setAssistantAnswer}
          form={form}
          setForm={setForm}
          notify={notify}
        />
      );
    if (page === "learning") return <LearningPage go={go} />;
    if (page === "profile")
      return (
        <ProfilePage
          farmer={farmer}
          level={level}
          setLevel={changeLevel}
          notify={notify}
          setF={setF}
          go={go}
          settings={settings}
          logout={logout}
        />
      );
    if (page === "settings")
      return (
        <SettingsPage
          settings={settings}
          setSettings={setSettings}
          notify={notify}
          go={go}
        />
      );
    if (page === "inventory")
      return (
        <Inventory
          inventory={inventory}
          setInventory={setInventory}
          setForm={setForm}
          setModal={setModal}
        />
      );
    if (page === "schemes" || page === "contact")
      return <InfoPage page={page} titleMap={titleMap} />;
    return (
      <section className="mp-card">
        <h1>{titleMap[page] || page}</h1>
        <p>Workspace</p>
      </section>
    );
  };

  const levelCfg = getLevel(level);
  const nav = [...levelCfg.bottom, ["More", "more", Menu]];
  return (
    <div className="mx-app" data-level={levelCfg.id}>
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        farmer={farmer}
        page={page}
        go={go}
        logout={logout}
        level={level}
      />
      <div className="mx-main-col">
        <Header {...headerProps} />
        {menu && (
          <div className="mx-profile-menu">
            <b>{farmer.name}</b>
            <button onClick={() => go("profile")}>My profile</button>
            <button onClick={() => go("settings")}>Profile settings</button>
            <button onClick={logout}>Sign out</button>
          </div>
        )}
        <main className="mx-main">
          <Suspense fallback={<PageLoading />}>{renderPage()}</Suspense>
          {screen === "dashboard" && <PageFlow level={level} page={page} go={go} />}
        </main>
        <Footer screen={screen} setScreen={setScreen} go={go} level={level} />
        <nav className="mx-bottom" aria-label="Primary">
          {nav.map(([label, id, Icon]) => (
            <button
              key={id}
              className={page === id ? "active" : ""}
              onClick={() => go(id)}
            >
              <span>
                <Icon size={21} />
              </span>
              {t(label)}
            </button>
          ))}
        </nav>
        <RecordModal
          setTasks={setTasks}
          setExpenses={setExpenses}
          setHarvests={setHarvests}
          setSales={setSales}
          setInventory={setInventory}
          form={form}
          setForm={setForm}
          modal={modal}
          setModal={setModal}
          notify={notify}
          cropNames={cropNames}
        />
        {toast && <div className="mp-toast">{toast}</div>}
      </div>
    </div>
  );
}
