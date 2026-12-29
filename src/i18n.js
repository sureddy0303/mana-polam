import { useSyncExternalStore } from "react";

/* Tiny language system: t("English text") returns Telugu when Telugu is chosen. */
import { LANGS, LOCALES } from "./locales.js";
export { LANGS };
const saved = (typeof localStorage !== "undefined" && localStorage.getItem("mp_lang")) || "te";
let lang = LANGS.some((l) => l.code === saved) ? saved : "te";
const subs = new Set();
/* accepts a code ("hi") or the language's own name ("हिन्दी") */
export const setLanguage = (v) => {
  const next = (LANGS.find((l) => l.code === v || l.native === v) || { code: "te" }).code;
  if (next === lang) return;
  lang = next;
  try { localStorage.setItem("mp_lang", lang); } catch {}
  document.documentElement.lang = lang;
  subs.forEach((f) => f());
};
export const useLang = () => useSyncExternalStore((f) => (subs.add(f), () => subs.delete(f)), () => lang);
export const langInfo = (c = lang) => LANGS.find((l) => l.code === c) || LANGS[0];
const TE = {
  Home: "హోమ్", Dashboard: "డాష్‌బోర్డ్", "My Farming Journey": "నా సాగు ప్రయాణం", "Farming Journey": "సాగు ప్రయాణం",
  "Today's Tasks": "ఈ రోజు పనులు", "Crop Guide": "పంట మార్గదర్శి", "Crop Planner": "పంటల ప్రణాళిక",
  "Learning Centre": "నేర్చుకునే కేంద్రం", "Ask an Expert": "నిపుణుడిని అడగండి", "My Farm": "నా పొలం",
  "My Farms": "నా పొలాలు", Weather: "వాతావరణం", "Harvest & Selling": "కోత & అమ్మకం", "My Profile": "నా ప్రొఫైల్",
  "Help & Support": "సహాయం", "Start here": "ఇక్కడ మొదలుపెట్టండి", "Learn & grow": "నేర్చుకోండి", "My farm": "నా పొలం",
  Account: "ఖాతా", Overview: "అవలోకనం", "Farm operations": "పొలం పనులు", "Money & markets": "డబ్బు & మార్కెట్",
  "Irrigation & Water": "నీటి పారుదల", Inventory: "సరుకులు", "Organic Farming": "సేంద్రియ సాగు",
  "Expenses & Finance": "ఖర్చులు", "Mandi Prices": "మండీ ధరలు", "Profit & Loss": "లాభం & నష్టం",
  "Crop Calendar & Tasks": "పంట క్యాలెండర్", Journey: "ప్రయాణం", Tasks: "పనులు", Learn: "నేర్చుకో", More: "మరిన్ని",
  "Sign out": "సైన్ అవుట్", Previous: "ముందు", "Next page": "తర్వాతి పేజీ",
  "Your farming route map": "మీ సాగు మార్గ పటం", "Follow the steps one by one. Tap a step to see how to do it.": "అడుగు అడుగునా అనుసరించండి. ఎలా చేయాలో చూడడానికి స్టెప్‌ను తాకండి.",
  Completed: "పూర్తయింది", "Do this now": "ఇప్పుడు చేయండి", Upcoming: "రాబోయేది", "Mark this step done": "ఈ స్టెప్ పూర్తయింది",
  Undo: "వెనక్కి", "How to do it": "ఎలా చేయాలి", "Watch demo video": "డెమో వీడియో చూడండి", "Finish the earlier step first": "ముందు స్టెప్ పూర్తి చేయండి",
  "steps done": "స్టెప్‌లు పూర్తి", "My farms and crops": "నా పొలాలు & పంటలు", "No farm added yet": "ఇంకా పొలం చేర్చలేదు",
  "Add farm or crop": "పొలం / పంట చేర్చండి", acres: "ఎకరాలు", "No crops yet": "ఇంకా పంటలు లేవు",
  "Estimated cost per acre": "ఎకరాకు అంచనా ఖర్చు", Seed: "విత్తనం", "Land preparation": "భూమి తయారీ", Fertilizer: "ఎరువులు",
  "Pest & disease": "పురుగు & తెగులు", Irrigation: "నీటి పారుదల", Labour: "కూలీలు", "Harvest & transport": "కోత & రవాణా",
  "Total for your farm size": "మీ పొలం విస్తీర్ణానికి మొత్తం", "Approximate. Real cost changes with place, season and prices.": "ఇది అంచనా మాత్రమే. ప్రాంతం, సీజన్, ధరలను బట్టి మారుతుంది.",
  "Start Cultivation": "సాగు మొదలుపెట్టండి", "Growing season": "సాగు కాలం", "Use my location": "నా లొకేషన్ వాడండి",
  "Finding your location...": "లొకేషన్ కనుగొంటున్నాం...", "Location saved": "లొకేషన్ సేవ్ అయింది",
  "Location access was denied. You can type your village instead.": "లొకేషన్ అనుమతి ఇవ్వలేదు. గ్రామం పేరు టైప్ చేయండి.",
  "Select Language": "భాషను ఎంచుకోండి", Continue: "కొనసాగించండి", "Get started": "మొదలుపెట్టండి",
  "Today's tasks": "ఈ రోజు పనులు", "See all": "అన్నీ చూడండి", "What would you like to do?": "మీరు ఏమి చేయాలనుకుంటున్నారు?",
  "FARMER TIP OF THE DAY": "ఈ రోజు రైతు చిట్కా", Namaskaram: "నమస్కారం",
  "Govt Schemes": "ప్రభుత్వ పథకాలు", Listen: "వినండి", Speak: "మాట్లాడండి", Today: "ఈ రోజు", "Weather needs internet": "వాతావరణానికి ఇంటర్నెట్ కావాలి",
  "Clear sky": "నిర్మలమైన ఆకాశం", "Partly cloudy": "కొంచెం మేఘాలు", Overcast: "మబ్బులు", Rain: "వర్షం", "Rain showers": "జల్లులు", Thunderstorm: "ఉరుములు", Fog: "పొగమంచు",
  "Good day for field work. Do today's step.": "పొలం పనులకు మంచి రోజు. ఈ రోజు స్టెప్ చేయండి.",
  "It is raining. Do not spray or add fertilizer today. Check that water drains from the field.": "వర్షం పడుతోంది. ఈ రోజు మందు కొట్టకండి, ఎరువు వేయకండి. పొలంలో నీరు పోతోందో చూడండి.",
  "Wind is strong. Do not spray medicine today.": "గాలి ఎక్కువగా ఉంది. ఈ రోజు మందు కొట్టకండి.",
  "Very hot. Work early morning or evening and water the crop then.": "చాలా వేడిగా ఉంది. ఉదయం లేదా సాయంత్రం పని చేసి, అప్పుడే నీరు పెట్టండి.", "Quick actions": "త్వరిత చర్యలు", "Today's steps": "ఈ రోజు స్టెప్‌లు",
  "Crop problem": "పంట సమస్య", "Call Kisan helpline": "కిసాన్ హెల్ప్‌లైన్‌కు కాల్", "Text size": "అక్షరాల సైజు",
};
export const registerTe = (o) => Object.assign(TE, o);
export function tr(s, l = lang) {
  if (l === "en" || !s) return s;
  return (l === "te" ? TE[s] : LOCALES[l]?.[s]) || s;
}
export const useT = () => { const l = useLang(); return (s) => tr(s, l); };
