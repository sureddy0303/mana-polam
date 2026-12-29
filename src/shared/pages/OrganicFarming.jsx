import React, { useState } from "react";
import { ChevronDown, Leaf, Recycle, Bug, Sprout, Droplets, Layers, FlaskConical, RotateCw, Globe2 } from "lucide-react";

/* General, non-prescriptive guidance. No fixed doses: confirm with local KVK / agriculture university. */
const topics = [
  ["Compost Preparation", Recycle, "Turn farm waste into soil food.", ["Collect crop residue, dung and green leaves; avoid plastic and diseased plants.", "Layer dry and green material, keep it moist like a squeezed sponge, and turn it every few weeks.", "Compost is ready when it smells earthy and the original material is no longer recognisable."]],
  ["Vermicomposting", Sprout, "Earthworms convert waste to rich manure.", ["Use a shaded bed or tank with a mix of partly decomposed dung and farm waste.", "Keep it moist, never waterlogged, and protect from ants, birds and direct sun.", "Harvest the dark, crumbly castings once the bedding has been converted."]],
  ["Soil Health", Layers, "Healthy soil grows healthy crops.", ["Get your soil tested through the Soil Health Card scheme or a local lab.", "Add organic matter every season to improve structure and water holding.", "Avoid leaving soil bare; cover it with crops or mulch."]],
  ["Mulching", Leaf, "Cover the soil to save water.", ["Spread straw, dry leaves or crop residue around plants.", "Mulch reduces evaporation, suppresses weeds and keeps roots cooler.", "Keep mulch a little away from plant stems to avoid rot."]],
  ["Crop Rotation", RotateCw, "Change crops to break pest cycles.", ["Follow a cereal with a legume (pulses fix nitrogen in the soil).", "Avoid growing the same family on the same plot year after year.", "Plan rotation with your season calendar and market demand."]],
  ["Natural Pest Management", Bug, "Prevent first, treat gently.", ["Scout fields weekly and learn which insects are friends (e.g. ladybirds, spiders).", "Use pheromone and sticky traps, resistant varieties and healthy seed.", "Use botanical sprays such as neem only as advised locally; always read guidance for your crop."]],
  ["Biofertilizers", FlaskConical, "Living microbes that feed the crop.", ["Rhizobium, Azotobacter, PSB and mycorrhiza help nutrient uptake.", "Buy from approved sources, check expiry, and store away from heat.", "Apply as seed, root or soil treatment as per the packet instructions."]],
  ["Water Conservation", Droplets, "Every drop counts.", ["Use drip or mulching to cut water use; irrigate early morning or evening.", "Make farm ponds, bunds and trenches to harvest rainwater.", "Avoid over-irrigation: it wastes water and washes out nutrients."]],
  ["Sustainable Practices", Globe2, "Farming that lasts for generations.", ["Grow a mix of crops and keep trees and hedges on bunds.", "Reduce burning of residue; compost or mulch it instead.", "Keep simple records so you can see what works on your farm."]],
];

export default function OrganicFarming() {
  const [open, setOpen] = useState(0);
  return (
    <>
      <div className="mx-page-head"><div><h1>Organic Farming</h1><p>Healthy soil, healthy future.</p></div></div>
      <div className="mx-card" style={{ padding: 8 }}>
        {topics.map(([title, Icon, tag, pts], i) => (
          <div key={title} className={`mx-acc ${open === i ? "open" : ""}`}>
            <button onClick={() => setOpen(open === i ? -1 : i)} aria-expanded={open === i}>
              <span className="mx-row-ic"><Icon size={19} /></span>
              <span className="mx-row-main"><b>{title}</b><small>{tag}</small></span>
              <ChevronDown size={18} />
            </button>
            {open === i && <ul>{pts.map((p) => <li key={p}>{p}</li>)}</ul>}
          </div>
        ))}
      </div>
      <p className="mx-note-line">Guidance is general and educational. Confirm products, doses and timing with your local KVK / State Agricultural University.</p>
    </>
  );
}
