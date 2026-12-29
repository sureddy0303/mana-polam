import { useMemo, useState } from "react";
import {
  Search,
  CalendarDays,
  HandHeart,
  Leaf,
  Bug,
  ChartNoAxesColumnIncreasing,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Sprout,
  X,
} from "lucide-react";
import "./CropRecords.css";
import { CostBox, VoiceMic } from "../../components/FarmExtras.jsx";
import { useT } from "../../i18n.js";

const groups = [
  {
    category: "Cereals",
    icon: "🌾",
    crops: [
      ["Rice", "వరి", "Kharif, Rabi"],
      ["Wheat", "గోధుమ", "Rabi"],
      ["Maize", "మొక్కజొన్న", "Kharif, Rabi"],
      ["Jowar", "జొన్న", "Kharif, Rabi"],
      ["Bajra", "సజ్జ", "Kharif"],
      ["Ragi", "రాగి", "Kharif"],
      ["Barley", "బార్లీ", "Rabi"],
      ["Foxtail Millet", "కొర్రలు", "Kharif"],
      ["Little Millet", "సామలు", "Kharif"],
      ["Kodo Millet", "అరికెలు", "Kharif"],
      ["Barnyard Millet", "ఊదలు", "Kharif"],
      ["Proso Millet", "వరిగలు", "Kharif"],
    ],
  },
  {
    category: "Pulses",
    icon: "🫘",
    crops: [
      ["Red Gram", "కంది", "Kharif"],
      ["Bengal Gram", "శనగ", "Rabi"],
      ["Green Gram", "పెసలు", "Kharif, Rabi"],
      ["Black Gram", "మినుములు", "Kharif, Rabi"],
      ["Lentil", "మసూర్", "Rabi"],
      ["Field Pea", "బఠాణీ", "Rabi"],
      ["Cowpea", "అలసందలు", "Kharif"],
      ["Horse Gram", "ఉలవలు", "Rabi"],
      ["Moth Bean", "మోత్ బీన్", "Kharif"],
      ["Field Bean", "చిక్కుడు", "Kharif"],
    ],
  },
  {
    category: "Oilseeds",
    icon: "💧",
    crops: [
      ["Groundnut", "వేరుశనగ", "Kharif, Rabi"],
      ["Sunflower", "సూర్యకాంతి", "Kharif, Rabi"],
      ["Soybean", "సోయాబీన్", "Kharif"],
      ["Sesame", "నువ్వులు", "Kharif, Rabi"],
      ["Mustard", "ఆవాలు", "Rabi"],
      ["Castor", "ఆముదం", "Kharif"],
      ["Safflower", "కుసుమ", "Rabi"],
      ["Linseed", "అవిసె", "Rabi"],
      ["Niger Seed", "గురుగు", "Kharif"],
    ],
  },
  {
    category: "Vegetables",
    icon: "🍅",
    crops: [
      ["Tomato", "టమాటా", "Kharif, Rabi"],
      ["Chilli", "మిర్చి", "Kharif, Rabi"],
      ["Brinjal", "వంకాయ", "Kharif, Rabi"],
      ["Onion", "ఉల్లిపాయ", "Rabi"],
      ["Potato", "బంగాళాదుంప", "Rabi"],
      ["Okra", "బెండకాయ", "Kharif"],
      ["Cabbage", "క్యాబేజీ", "Rabi"],
      ["Cauliflower", "కాలీఫ్లవర్", "Rabi"],
      ["Carrot", "క్యారెట్", "Rabi"],
      ["Radish", "ముల్లంగి", "Rabi"],
      ["Cucumber", "దోసకాయ", "Zaid"],
      ["Bottle Gourd", "సొరకాయ", "Kharif"],
      ["Bitter Gourd", "కాకరకాయ", "Kharif"],
      ["Ridge Gourd", "బీరకాయ", "Kharif"],
      ["Pumpkin", "గుమ్మడికాయ", "Kharif"],
      ["Beans", "చిక్కుడు", "Rabi"],
      ["Spinach", "పాలకూర", "Rabi"],
      ["Garlic", "వెల్లుల్లి", "Rabi"],
    ],
  },
  {
    category: "Fruits",
    icon: "🥭",
    crops: [
      ["Mango", "మామిడి", "Perennial"],
      ["Banana", "అరటి", "Perennial"],
      ["Papaya", "బొప్పాయి", "Perennial"],
      ["Guava", "జామ", "Perennial"],
      ["Pomegranate", "దానిమ్మ", "Perennial"],
      ["Sweet Orange", "బత్తాయి", "Perennial"],
      ["Lemon", "నిమ్మ", "Perennial"],
      ["Grapes", "ద్రాక్ష", "Perennial"],
      ["Apple", "ఆపిల్", "Perennial"],
      ["Pineapple", "అనాస", "Perennial"],
      ["Watermelon", "పుచ్చకాయ", "Zaid"],
      ["Muskmelon", "ఖర్బూజ", "Zaid"],
      ["Sapota", "సపోటా", "Perennial"],
      ["Jackfruit", "పనస", "Perennial"],
      ["Litchi", "లిచీ", "Perennial"],
      ["Custard Apple", "సీతాఫలం", "Perennial"],
    ],
  },
  {
    category: "Spices",
    icon: "🌶️",
    crops: [
      ["Turmeric", "పసుపు", "Kharif"],
      ["Ginger", "అల్లం", "Kharif"],
      ["Black Pepper", "మిరియాలు", "Perennial"],
      ["Cardamom", "యాలకులు", "Perennial"],
      ["Coriander", "ధనియాలు", "Rabi"],
      ["Cumin", "జీలకర్ర", "Rabi"],
      ["Fenugreek", "మెంతులు", "Rabi"],
      ["Clove", "లవంగాలు", "Perennial"],
      ["Cinnamon", "దాల్చిన చెక్క", "Perennial"],
    ],
  },
  {
    category: "Commercial",
    icon: "🌱",
    crops: [
      ["Cotton", "పత్తి", "Kharif"],
      ["Sugarcane", "చెరకు", "Annual"],
      ["Jute", "జనపనార", "Kharif"],
      ["Tobacco", "పొగాకు", "Rabi"],
      ["Mesta", "మెస్టా", "Kharif"],
    ],
  },
  {
    category: "Plantation",
    icon: "🌴",
    crops: [
      ["Coconut", "కొబ్బరి", "Perennial"],
      ["Arecanut", "వక్క", "Perennial"],
      ["Tea", "తేయాకు", "Perennial"],
      ["Coffee", "కాఫీ", "Perennial"],
      ["Rubber", "రబ్బరు", "Perennial"],
      ["Cashew", "జీడిమామిడి", "Perennial"],
    ],
  },
  {
    category: "Flowers",
    icon: "🌸",
    crops: [
      ["Marigold", "బంతి", "Kharif, Rabi"],
      ["Jasmine", "మల్లె", "Perennial"],
      ["Rose", "గులాబీ", "Perennial"],
      ["Chrysanthemum", "చామంతి", "Rabi"],
      ["Tuberose", "సంపంగి", "Perennial"],
    ],
  },
  {
    category: "Fodder",
    icon: "🌿",
    crops: [
      ["Napier Grass", "నేపియర్ గడ్డి", "Perennial"],
      ["Berseem", "బర్సీమ్", "Rabi"],
      ["Lucerne", "లూసెర్న్", "Rabi"],
      ["Fodder Maize", "మేత మొక్కజొన్న", "Kharif"],
      ["Fodder Sorghum", "మేత జొన్న", "Kharif"],
      ["Sunhemp", "జనుము", "Kharif"],
      ["Dhaincha", "జీలుగ", "Kharif"],
    ],
  },
];
// A crop-specific search phrase and unique lock are assigned to EVERY crop.
// This prevents all cards from sharing one generic crop image.
const cropImageTerms = {
  Rice: "rice paddy plant golden panicles field",
  Wheat: "wheat ears grain field",
  Maize: "maize corn cobs plant field",
  Jowar: "sorghum jowar grain head plant",
  Bajra: "pearl millet bajra ear plant",
  Ragi: "finger millet ragi crop",
  Barley: "barley grain ears crop",
  "Foxtail Millet": "foxtail millet crop panicles",
  "Little Millet": "little millet crop",
  "Kodo Millet": "kodo millet crop",
  "Barnyard Millet": "barnyard millet crop",
  "Proso Millet": "proso millet crop",
  "Red Gram": "pigeon pea red gram pods plant",
  "Bengal Gram": "chickpea bengal gram plant pods",
  "Green Gram": "mung bean green gram pods plant",
  "Black Gram": "black gram urad bean pods plant",
  Lentil: "lentil plants pods field",
  "Field Pea": "field peas plant pods",
  Cowpea: "cowpea pods plant field",
  "Horse Gram": "horse gram plant pods",
  "Moth Bean": "moth bean plant pods",
  "Field Bean": "field bean plant pods",
  Groundnut: "groundnut peanut plant pods harvest",
  Sunflower: "sunflower oilseed crop field",
  Soybean: "soybean plant pods field",
  Sesame: "sesame seed crop plant",
  Mustard: "mustard yellow flowers seed crop",
  Castor: "castor oil plant seed pods",
  Safflower: "safflower orange flower crop",
  Linseed: "flax linseed blue flowers crop",
  "Niger Seed": "niger seed guizotia crop",
  Tomato: "tomato plant ripe tomatoes",
  Chilli: "red green chilli pepper plant",
  Brinjal: "eggplant brinjal purple fruit plant",
  Onion: "onion bulbs crop harvest",
  Potato: "potato plant tubers harvest",
  Okra: "okra lady finger plant pods",
  Cabbage: "cabbage heads vegetable field",
  Cauliflower: "cauliflower plant white head",
  Carrot: "carrot roots crop",
  Radish: "radish root vegetable crop",
  Cucumber: "cucumber vine fruit plant",
  "Bottle Gourd": "bottle gourd vine fruit",
  "Bitter Gourd": "bitter melon bitter gourd vine",
  "Ridge Gourd": "ridge gourd vine vegetable",
  Pumpkin: "pumpkin plant orange fruit",
  Beans: "green beans pods plant",
  Spinach: "spinach leafy vegetable crop",
  Garlic: "garlic bulbs plant crop",
  Mango: "mango tree ripe mango fruits",
  Banana: "banana plant bunch fruits",
  Papaya: "papaya tree ripe fruits",
  Guava: "guava tree fruits",
  Pomegranate: "pomegranate tree red fruits",
  "Sweet Orange": "sweet orange citrus tree fruits",
  Lemon: "lemon tree yellow fruits",
  Grapes: "grape vineyard bunches",
  Apple: "apple orchard red fruits",
  Pineapple: "pineapple plant fruit field",
  Watermelon: "watermelon fruit vine field",
  Muskmelon: "muskmelon cantaloupe vine fruit",
  Sapota: "sapodilla chikoo tree fruits",
  Jackfruit: "jackfruit tree large fruit",
  Litchi: "litchi lychee tree fruits",
  "Custard Apple": "custard apple sitaphal tree fruit",
  Turmeric: "turmeric plant rhizomes harvest",
  Ginger: "ginger plant rhizomes",
  "Black Pepper": "black pepper vine peppercorn clusters",
  Cardamom: "green cardamom pods plant",
  Coriander: "coriander dhania crop seeds",
  Cumin: "cumin jeera plant seeds",
  Fenugreek: "fenugreek methi leaves seed crop",
  Clove: "clove tree flower buds",
  Cinnamon: "cinnamon tree bark spice",
  Cotton: "cotton plant white bolls field",
  Sugarcane: "sugarcane tall crop field",
  Jute: "jute fibre crop plants",
  Tobacco: "tobacco plant leaves field",
  Mesta: "mesta kenaf fibre crop",
  Coconut: "coconut palm tree coconuts",
  Arecanut: "areca nut palm plantation",
  Tea: "tea plantation green leaves",
  Coffee: "coffee plant red coffee cherries",
  Rubber: "rubber tree plantation tapping",
  Cashew: "cashew tree cashew apples nuts",
  Marigold: "marigold orange yellow flower field",
  Jasmine: "jasmine white flowers plant",
  Rose: "rose flower cultivation field",
  Chrysanthemum: "chrysanthemum flower crop",
  Tuberose: "tuberose flower farm",
  "Napier Grass": "napier elephant grass fodder crop",
  Berseem: "berseem clover fodder crop",
  Lucerne: "alfalfa lucerne fodder field",
  "Fodder Maize": "fodder maize green crop",
  "Fodder Sorghum": "fodder sorghum forage crop",
  Sunhemp: "sunn hemp green manure crop",
  Dhaincha: "dhaincha sesbania green manure crop",
};
const cropImageFiles = {
  Rice: "/images/crops/rice.jpg",
  Wheat: "/images/crops/wheat.jpg",
  Maize: "/images/crops/maize.jpg",
  Jowar: "/images/crops/jowar.jpg",
  Bajra: "/images/crops/bajra.jpg",
  Ragi: "/images/crops/ragi.jpg",
  Barley: "/images/crops/barley.jpg",
  "Foxtail Millet": "/images/crops/foxtail_millet.jpg",
  "Kodo Millet": "/images/crops/kodo_millet.jpg",
  "Barnyard Millet": "/images/crops/barnyard_millet.jpg",
  "Red Gram": "/images/crops/pigeon_pea.jpg",
  "Bengal Gram": "/images/crops/bengal_gram.jpg",
  "Green Gram": "/images/crops/bean.jpg",
  "Black Gram": "/images/crops/black_gram.jpg",
  Lentil: "/images/crops/lentil.jpg",
  "Field Pea": "/images/crops/pea.jpg",
  Cowpea: "/images/crops/cowpea.jpg",
  "Field Bean": "/images/crops/bean.jpg",
  Groundnut: "/images/crops/groundnut.jpg",
  Sunflower: "/images/crops/sunflower.jpg",
  Soybean: "/images/crops/soybean.jpg",
  Sesame: "/images/crops/sesame.jpg",
  Mustard: "/images/crops/mustard.jpg",
  Castor: "/images/crops/castor.jpg",
  Safflower: "/images/crops/safflower.jpg",
  Linseed: "/images/crops/linseed.jpg",
  Tomato: "/images/crops/tomato.jpg",
  Chilli: "/images/crops/chilli.jpg",
  Brinjal: "/images/crops/brinjal.jpg",
  Onion: "/images/crops/onion.jpg",
  Potato: "/images/crops/potato.jpg",
  Okra: "/images/crops/okra.jpg",
  Cabbage: "/images/crops/cabbage.jpg",
  Cauliflower: "/images/crops/cauliflower.jpg",
  Carrot: "/images/crops/carrot.jpg",
  Cucumber: "/images/crops/cucumber.jpg",
  "Bottle Gourd": "/images/crops/bottle_gourd.jpg",
  "Ridge Gourd": "/images/crops/ridge_gourd.jpg",
  Pumpkin: "/images/crops/pumpkin.jpg",
  Spinach: "/images/crops/spinach.jpg",
  Garlic: "/images/crops/garlic.jpg",
  Beans: "/images/crops/bean.jpg",
  Mango: "/images/crops/mango.jpg",
  Banana: "/images/crops/banana.jpg",
  Papaya: "/images/crops/papaya.jpg",
  Guava: "/images/crops/guava.jpg",
  Pomegranate: "/images/crops/pomegranate.jpg",
  "Sweet Orange": "/images/crops/orange.jpg",
  Grapes: "/images/crops/grapes.jpg",
  Apple: "/images/crops/apple.jpg",
  Pineapple: "/images/crops/pineapple.jpg",
  Watermelon: "/images/crops/watermelon.jpg",
  Turmeric: "/images/crops/turmeric.jpg",
  Ginger: "/images/crops/ginger.jpg",
  "Black Pepper": "/images/crops/black_pepper.jpg",
  Coriander: "/images/crops/coriander.jpg",
  Fenugreek: "/images/crops/fenugreek.jpg",
  Cotton: "/images/crops/cotton.jpg",
  Coconut: "/images/crops/coconut.jpg",
  Arecanut: "/images/crops/arecanut.jpg",
  Tea: "/images/crops/tea.jpg",
  Coffee: "/images/crops/coffee.jpg",
  Cashew: "/images/crops/cashew.jpg",
};
const allCrops = groups.flatMap((g) =>
  g.crops.map(([name, te, seasons]) => ({
    name,
    te,
    seasons,
    category: g.category,
    icon: g.icon,
    image: cropImageFiles[name] || null,
  })),
);
const seasons = ["All Seasons", "Kharif", "Rabi", "Zaid", "Perennial"];
const states = [
  "All States",
  "Andhra Pradesh",
  "Telangana",
  "Punjab",
  "Uttar Pradesh",
  "Maharashtra",
  "Karnataka",
  "Tamil Nadu",
  "Gujarat",
  "Rajasthan",
  "West Bengal",
  "Kerala",
  "Assam",
  "Himachal Pradesh",
];
const categoryTabs = [
  { category: "All Crops", icon: "▦" },
  ...groups.map((g) => ({ category: g.category, icon: g.icon })),
];

export default function CropRecords({ onStartCultivation }) {
  const t = useT();
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All Crops");
  const [season, setSeason] = useState("All Seasons");
  const [state, setState] = useState("All States");
  const [sort, setSort] = useState("A–Z");
  const [page, setPage] = useState(1);
  const [selected, setSelected] = useState(null);
  const filtered = useMemo(() => {
    let list = allCrops.filter(
      (c) =>
        (category === "All Crops" || c.category === category) &&
        (season === "All Seasons" || c.seasons.split(", ").includes(season)) &&
        (c.name.toLowerCase().includes(query.toLowerCase()) ||
          c.te.includes(query)),
    );
    return [...list].sort((a, b) =>
      sort === "Z–A"
        ? b.name.localeCompare(a.name)
        : a.name.localeCompare(b.name),
    );
  }, [query, category, season, sort]);
  const pageSize = 18,
    pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
  const visible = filtered.slice((page - 1) * pageSize, page * pageSize);
  const changeCategory = (v) => {
    setCategory(v);
    setPage(1);
  };
  return (
    <main className="cr-catalog">
      <section className="cr-hero">
        <div className="cr-hero-copy">
          <span className="cr-leaf-mark">🍃</span>
          <div>
            <h1>
              Crop Planner <i>/</i> పంటల ప్రణాళిక
            </h1>
            <p>
              Choose a crop, get the complete cultivation guide, schedule, and
              recommendations.
            </p>
            <p className="cr-telugu">
              మీ పొలం కోసం పంటను ఎంచుకోండి, పూర్తి సాగు మార్గదర్శకాలు పొందండి.
            </p>
          </div>
        </div>
        <div className="cr-hero-photo" />
      </section>
      <section className="cr-tools-strip">
        <div>
          <CalendarDays />
          <span>
            <b>Cultivation Calendar</b>
            <small>సాగు క్యాలెండర్</small>
          </span>
        </div>
        <div>
          <HandHeart />
          <span>
            <b>Best Practices</b>
            <small>ఉత్తమ పద్ధతులు</small>
          </span>
        </div>
        <div>
          <Leaf />
          <span>
            <b>Fertilizer & Irrigation</b>
            <small>ఎరువులు & నీటిపారుదల</small>
          </span>
        </div>
        <div>
          <Bug />
          <span>
            <b>Pest & Disease Control</b>
            <small>తెగుళ్లు & వ్యాధి నియంత్రణ</small>
          </span>
        </div>
        <div>
          <ChartNoAxesColumnIncreasing />
          <span>
            <b>Yield & Profit</b>
            <small>దిగుబడి & లాభం</small>
          </span>
        </div>
      </section>
      <section className="cr-filter-bar">
        <label className="cr-search">
          <Search />
          <input
            value={query}
            onChange={(e) => {
              setQuery(e.target.value);
              setPage(1);
            }}
            placeholder="Search crops (e.g., Rice, Chilli, Mango...)"
            aria-label="Search crops"
          />
          <VoiceMic onText={(v) => { setQuery(v); setPage(1); }} />
          <button
            type="button"
            onClick={() => setQuery("")}
            aria-label="Clear search"
          >
            {query && <X size={16} />}
          </button>
        </label>
        <label>
          <select
            value={category}
            onChange={(e) => changeCategory(e.target.value)}
            aria-label="Category"
          >
            <option>All Crops</option>
            {groups.map((g) => (
              <option key={g.category}>{g.category}</option>
            ))}
          </select>
          <ChevronDown />
        </label>
        <label>
          <select
            value={season}
            onChange={(e) => {
              setSeason(e.target.value);
              setPage(1);
            }}
            aria-label="Season"
          >
            {seasons.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <ChevronDown />
        </label>
        <label>
          <select
            value={state}
            onChange={(e) => {
              setState(e.target.value);
              setPage(1);
            }}
            aria-label="State"
          >
            {states.map((s) => (
              <option key={s}>{s}</option>
            ))}
          </select>
          <ChevronDown />
        </label>
      </section>
      <nav className="cr-category-tabs" aria-label="Crop categories">
        {categoryTabs.map((t) => (
          <button
            key={t.category}
            className={category === t.category ? "active" : ""}
            onClick={() => changeCategory(t.category)}
          >
            <strong>{t.icon}</strong>
            <span>{t.category}</span>
          </button>
        ))}
      </nav>
      <div className="cr-results-head">
        <h2>
          {category === "All Crops" ? "All Crops" : category}{" "}
          <span>({filtered.length} Crops)</span>
        </h2>
        <label>
          Sort by:{" "}
          <select value={sort} onChange={(e) => setSort(e.target.value)}>
            <option>A–Z</option>
            <option>Z–A</option>
          </select>
        </label>
      </div>
      {visible.length ? (
        <div className="cr-crop-grid">
          {visible.map((c) => (
            <article className="cr-crop-card" key={c.name}>
              {c.image ? (
                <img
                  className="cr-crop-image"
                  src={c.image}
                  alt={`${c.name} crop`}
                  loading="lazy"
                  decoding="async"
                />
              ) : (
                <div
                  className="cr-crop-image cr-image-placeholder"
                  aria-label={`${c.name} image unavailable`}
                >
                  {c.icon}
                </div>
              )}
              <div className="cr-crop-info">
                <h3>{c.name}</h3>
                <p className="cr-crop-telugu">{c.te}</p>
                <span
                  className={`cr-category-tag tag-${c.category.toLowerCase()}`}
                >
                  {c.category}
                </span>
                <div className="cr-season-tags">
                  {c.seasons.split(", ").map((s) => (
                    <small key={s}>{s}</small>
                  ))}
                </div>
                <button
                  className="cr-view-details"
                  onClick={() => setSelected(c)}
                >
                  View Details <span>→</span>
                </button>
              </div>
            </article>
          ))}
        </div>
      ) : (
        <div className="cr-no-results">
          <Sprout />
          <h3>No crops found</h3>
          <p>Try another crop name or change the filters.</p>
          <button
            onClick={() => {
              setQuery("");
              setCategory("All Crops");
              setSeason("All Seasons");
              setState("All States");
            }}
          >
            Clear filters
          </button>
        </div>
      )}
      <div className="cr-pagination">
        <button
          disabled={page === 1}
          onClick={() => setPage((p) => p - 1)}
          aria-label="Previous page"
        >
          <ChevronLeft />
        </button>
        {Array.from({ length: pageCount }, (_, i) => i + 1)
          .slice(0, 5)
          .map((n) => (
            <button
              key={n}
              className={page === n ? "active" : ""}
              onClick={() => setPage(n)}
            >
              {n}
            </button>
          ))}
        {pageCount > 5 && (
          <>
            <span>…</span>
            <button
              onClick={() => setPage(pageCount)}
              className={page === pageCount ? "active" : ""}
            >
              {pageCount}
            </button>
          </>
        )}
        <button
          disabled={page === pageCount}
          onClick={() => setPage((p) => p + 1)}
          aria-label="Next page"
        >
          <ChevronRight />
        </button>
      </div>
      {selected && (
        <div
          className="cr-modal-backdrop"
          role="presentation"
          onClick={() => setSelected(null)}
        >
          <section
            className="cr-crop-modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="cr-modal-title"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              className="cr-modal-close"
              onClick={() => setSelected(null)}
              aria-label="Close"
            >
              <X />
            </button>
            {selected.image ? (
              <img
                className="cr-crop-image"
                src={selected.image}
                alt={`${selected.name} crop`}
              />
            ) : (
              <div className="cr-crop-image cr-image-placeholder">
                {selected.icon}
              </div>
            )}
            <div>
              <span className="cr-category-tag">{selected.category}</span>
              <h2 id="cr-modal-title">
                {selected.name} <small>{selected.te}</small>
              </h2>
              <p>
                <b>{t("Growing season")}:</b> {selected.seasons}
              </p>
              <p>
                Crop-specific soil preparation, seed selection, irrigation,
                nutrient management, pest control, harvesting and yield guidance
                will be available in the cultivation journey.
              </p>
              <CostBox name={selected.name} />
              <button
                className="cr-view-details"
                onClick={() => {
                  onStartCultivation?.(selected);
                  setSelected(null);
                }}
              >
                {t("Start Cultivation")} <span>→</span>
              </button>
            </div>
          </section>
        </div>
      )}
    </main>
  );
}
