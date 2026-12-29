import { registerTe } from "../i18n.js";

/* ---------- 13 farming steps: every farmer follows them in order ---------- */
export const STEPS = [
  { n: "Crop Selection & Planning", te: "పంట ఎంపిక & ప్రణాళిక", icon: "🗺️",
    how: ["Ask which crop sold well near you last year.", "Check the season: Kharif (rain), Rabi (winter), Zaid (summer).", "Open Crop Planner and read the estimated cost before you decide."],
    howTe: ["గత ఏడాది మీ ప్రాంతంలో ఏ పంట బాగా అమ్ముడైందో అడగండి.", "సీజన్ చూడండి: ఖరీఫ్ (వర్షం), రబీ (చలికాలం), జైద్ (వేసవి).", "నిర్ణయించే ముందు పంటల ప్రణాళికలో అంచనా ఖర్చు చూడండి."] },
  { n: "Soil & Water Testing", te: "నేల & నీటి పరీక్ష", icon: "🧪",
    how: ["Take soil from 5 spots, 15 cm deep, and mix it.", "Dry it in shade and give about half a kilo to the soil lab or KVK.", "Keep the report. It tells you how much fertilizer is really needed."],
    howTe: ["5 చోట్ల 15 సెం.మీ. లోతు నుంచి మట్టి తీసి కలపండి.", "నీడలో ఆరబెట్టి అర కిలో మట్టిని భూసార పరీక్షా కేంద్రం / KVK కి ఇవ్వండి.", "రిపోర్ట్ భద్రంగా ఉంచండి. ఎంత ఎరువు కావాలో అది చెబుతుంది."] },
  { n: "Land Preparation", te: "భూమి తయారీ", icon: "🚜",
    how: ["Remove old stubble and weeds.", "Plough 2 to 3 times and let the sun dry the soil.", "Level the field and make bunds or ridges."],
    howTe: ["పాత మోళ్లు, కలుపు తీసేయండి.", "2-3 సార్లు దున్ని ఎండకు ఆరనివ్వండి.", "పొలాన్ని సమం చేసి గట్లు / బోదెలు చేయండి."] },
  { n: "Seed / Planting Material Selection", te: "విత్తనం ఎంపిక", icon: "🌰",
    how: ["Buy certified seed from a licensed shop. Keep the bill.", "Choose a variety that suits your season and area.", "Treat seed before sowing as the label says."],
    howTe: ["లైసెన్స్ ఉన్న షాపులో ధృవీకరించిన విత్తనం కొని బిల్లు ఉంచండి.", "మీ సీజన్, ప్రాంతానికి సరిపడే రకం ఎంచుకోండి.", "లేబుల్ ప్రకారం విత్తన శుద్ధి చేయండి."] },
  { n: "Nursery & Propagation", te: "నారుమడి & మొక్కల పెంపకం", icon: "🌱",
    how: ["Make a raised bed near water for crops that need seedlings.", "Sow thinly and keep the bed moist, not flooded.", "Seedlings are ready in 3 to 5 weeks. Direct-sown crops skip this step."],
    howTe: ["నారు కావలసిన పంటలకు నీటి దగ్గర ఎత్తైన మడి చేయండి.", "పలుచగా విత్తి తడిగా ఉంచండి, నీరు నిలవనివ్వకండి.", "3-5 వారాల్లో నారు సిద్ధం. నేరుగా విత్తే పంటలకు ఈ దశ లేదు."] },
  { n: "Sowing / Transplanting", te: "విత్తడం / నాట్లు", icon: "🌾",
    how: ["Sow after good rain or irrigation when soil is moist.", "Keep the right gap between rows and plants.", "Fill gaps within 10 days so the field is even."],
    howTe: ["మంచి వర్షం / తడి తర్వాత నేల తేమగా ఉన్నప్పుడు విత్తండి.", "వరుసల మధ్య, మొక్కల మధ్య సరైన దూరం ఉంచండి.", "10 రోజుల్లో ఖాళీలు నింపండి."] },
  { n: "Irrigation Management", te: "నీటి నిర్వహణ", icon: "💧",
    how: ["Push a finger 5 cm into soil. Water only if it is dry.", "Water early morning or evening.", "Do not let water stand around the roots."],
    howTe: ["వేలిని 5 సెం.మీ. నేలలో పెట్టండి. పొడిగా ఉంటేనే నీరు పెట్టండి.", "ఉదయం లేదా సాయంత్రం నీరు పెట్టండి.", "వేర్ల దగ్గర నీరు నిలవనివ్వకండి."] },
  { n: "Fertilizer & Nutrient Management", te: "ఎరువుల నిర్వహణ", icon: "🧺",
    how: ["Use the amounts in your soil test report.", "Add compost or farmyard manure first.", "Give fertilizer in parts, not all at once."],
    howTe: ["భూసార పరీక్ష రిపోర్ట్ ప్రకారం ఎరువు వేయండి.", "ముందు కంపోస్టు / పశువుల ఎరువు వేయండి.", "ఒకేసారి కాకుండా విడతలుగా వేయండి."] },
  { n: "Weed Management", te: "కలుపు నివారణ", icon: "🌿",
    how: ["Remove weeds in the first 30 days. This matters most.", "Hoe or weed by hand between rows.", "Mulching keeps weeds down and soil cool."],
    howTe: ["మొదటి 30 రోజుల్లో కలుపు తీయండి. ఇది చాలా ముఖ్యం.", "వరుసల మధ్య గొర్రు / చేతితో కలుపు తీయండి.", "మల్చింగ్ కలుపును అడ్డుకుని నేలను చల్లగా ఉంచుతుంది."] },
  { n: "Pest & Disease Management", te: "పురుగు & తెగులు నివారణ", icon: "🐛",
    how: ["Check leaves, top and underside, twice a week.", "Take a photo and ask the Agri officer before spraying.", "Use neem or yellow sticky traps first."],
    howTe: ["వారానికి రెండుసార్లు ఆకుల పైన, కింద చూడండి.", "మందు కొట్టే ముందు ఫోటో తీసి వ్యవసాయ అధికారిని అడగండి.", "ముందు వేప మందు, పసుపు జిగురు అట్టలు వాడండి."] },
  { n: "Crop Growth Monitoring", te: "పంట పెరుగుదల పరిశీలన", icon: "🔍",
    how: ["Walk the field every few days.", "Note yellow leaves, wilting or uneven growth.", "Write what you see in Today's Tasks."],
    howTe: ["రోజుకొకసారి లేదా మూడు రోజులకోసారి పొలం తిరగండి.", "ఆకులు పసుపు, వాడిపోవడం, అసమాన పెరుగుదల గమనించండి.", "చూసినది పనుల్లో రాసుకోండి."] },
  { n: "Harvesting", te: "కోత", icon: "🧺",
    how: ["Harvest when the crop shows maturity signs, in dry weather.", "Use clean tools and clean bags.", "Record the quantity you harvested."],
    howTe: ["పంట పక్వానికి వచ్చాక, పొడి వాతావరణంలో కోయండి.", "శుభ్రమైన పరికరాలు, సంచులు వాడండి.", "ఎంత దిగుబడి వచ్చిందో రాసుకోండి."] },
  { n: "Post-Harvest & Marketing", te: "కోత తర్వాత & అమ్మకం", icon: "🏪",
    how: ["Dry and grade the produce.", "Check Mandi Prices in the app before you sell.", "Record the sale so you can see your profit."],
    howTe: ["ఆరబెట్టి గ్రేడింగ్ చేయండి.", "అమ్మే ముందు యాప్‌లో మండీ ధరలు చూడండి.", "అమ్మకం నమోదు చేస్తే లాభం తెలుస్తుంది."] },
];
STEPS.forEach((s) => registerTe({ [s.n]: s.te, ...Object.fromEntries(s.how.map((h, i) => [h, s.howTe[i]])) }));

/* Paste a YouTube video id per step here to play it inside the app.
   Until then the button opens YouTube results for that step and crop. */
export const VIDEO_IDS = {};
export const videoLink = (step, crop, language) =>
  `https://www.youtube.com/results?search_query=${encodeURIComponent(`${step} ${crop} farming ${language && language !== "English" ? language : "for farmers"}`)}`;

/* ---------- estimated cost per acre (Rs, first season, rough AP/Telangana-type averages) ---------- */
const FIELD = [8, 12, 18, 8, 10, 24, 20], HORT = [14, 8, 20, 14, 10, 24, 10];
export const COST_PARTS = ["Seed", "Land preparation", "Fertilizer", "Pest & disease", "Irrigation", "Labour", "Harvest & transport"];
registerTe({});
const rows = (shares, list) => list.split(",").map((x) => { const [n, c] = x.split(":"); return [n.trim(), +c, shares]; });
const COSTS = Object.fromEntries([
  ...rows(FIELD, "Rice:32000,Wheat:22000,Maize:24000,Jowar:14000,Bajra:12000,Ragi:15000,Barley:16000,Foxtail Millet:10000,Little Millet:10000,Kodo Millet:10000,Barnyard Millet:10000,Proso Millet:10000,Red Gram:18000,Bengal Gram:17000,Green Gram:12000,Black Gram:12000,Lentil:14000,Field Pea:15000,Cowpea:12000,Horse Gram:9000,Moth Bean:9000,Field Bean:14000,Groundnut:28000,Sunflower:20000,Soybean:18000,Sesame:12000,Mustard:14000,Castor:15000,Safflower:13000,Linseed:12000,Niger Seed:9000,Cotton:35000,Jute:25000,Mesta:15000,Napier Grass:20000,Berseem:14000,Lucerne:18000,Fodder Maize:15000,Fodder Sorghum:10000,Sunhemp:5000,Dhaincha:5000"),
  ...rows(HORT, "Tomato:90000,Chilli:85000,Brinjal:60000,Onion:55000,Potato:70000,Okra:45000,Cabbage:50000,Cauliflower:52000,Carrot:40000,Radish:25000,Cucumber:40000,Bottle Gourd:35000,Bitter Gourd:45000,Ridge Gourd:38000,Pumpkin:30000,Beans:40000,Spinach:20000,Garlic:80000,Mango:45000,Banana:110000,Papaya:70000,Guava:50000,Pomegranate:95000,Sweet Orange:60000,Lemon:50000,Grapes:250000,Apple:200000,Pineapple:120000,Watermelon:35000,Muskmelon:35000,Sapota:45000,Jackfruit:35000,Litchi:55000,Custard Apple:40000,Turmeric:100000,Ginger:130000,Black Pepper:60000,Cardamom:120000,Coriander:20000,Cumin:25000,Fenugreek:15000,Clove:60000,Cinnamon:50000,Tobacco:50000,Coconut:40000,Arecanut:70000,Tea:100000,Coffee:80000,Rubber:70000,Cashew:35000,Marigold:40000,Jasmine:60000,Rose:150000,Chrysanthemum:80000,Tuberose:75000"),
].map(([n, c, s]) => [n.toLowerCase(), { total: c, shares: s }]));
const ALIAS = { paddy: "rice", "mirchi (chilli)": "chilli", tur: "red gram" };
export function costFor(name = "") {
  const k = name.toLowerCase().trim();
  const e = COSTS[ALIAS[k] || k];
  if (!e) return null;
  return { total: e.total, parts: COST_PARTS.map((p, i) => [p, Math.round((e.total * e.shares[i]) / 100)]) };
}
export const rs = (n) => `₹${Math.round(Number(n) || 0).toLocaleString("en-IN")}`;
