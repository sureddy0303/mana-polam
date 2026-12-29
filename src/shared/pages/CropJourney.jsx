import React, { useState } from "react";
import { canOpen } from "../../levels/levelConfig.js";
import {
  CalendarDays,
  ClipboardList,
  ChevronRight,
  ChevronDown,
  Check,
  Circle,
  Play,
  BookOpen,
  Plus,
} from "lucide-react";
import { Button } from "../../components/FormControls.jsx";

/* ------------------------------------------------------------------ */
/* Stage-specific content. The order must match the `stages` prop.     */
/* No fertilizer / pesticide doses here: follow soil test + KVK advice. */
/* ------------------------------------------------------------------ */
const STAGE_DATA = [
  {
    objective:
      "Get the field level, soft and weed-free so seedlings establish evenly and water stays uniform.",
    activities: [
      "Clear stubble, weeds and bunds from the previous crop.",
      "Plough and puddle the field when it has enough water.",
      "Level the field so water depth is even everywhere.",
      "Repair bunds and check irrigation channels and outlets.",
    ],
    tasks: [
      "Clear weeds and old stubble",
      "Plough and puddle the field",
      "Level the field",
      "Repair bunds and channels",
    ],
    inputs: [
      "Tractor or power tiller (own or hired)",
      "Organic manure or green manure, if planned",
      "Soil-test report",
    ],
    costs: [
      "Ploughing and puddling charges",
      "Labour for bund repair",
      "Soil testing fee",
    ],
  },
  {
    objective:
      "Choose a variety suited to your season and region, and raise healthy seedlings in a nursery.",
    activities: [
      "Pick a variety recommended for your area and season.",
      "Prepare a raised nursery bed near a water source.",
      "Soak and sow quality seed on the bed.",
      "Keep the nursery moist and watch for pests.",
    ],
    tasks: [
      "Select certified seed",
      "Prepare nursery bed",
      "Sow seed in nursery",
      "Check nursery moisture daily",
    ],
    inputs: [
      "Certified seed of the chosen variety",
      "Nursery bed materials",
      "Seed treatment advice from KVK / ANGRAU",
    ],
    costs: ["Seed purchase", "Nursery labour", "Seed treatment materials"],
  },
  {
    objective:
      "Move healthy seedlings to the main field at the right age and spacing for a uniform stand.",
    activities: [
      "Pull seedlings carefully so roots stay intact.",
      "Transplant at the spacing advised for your variety.",
      "Plant a few seedlings per hill, not too deep.",
      "Fill gaps within the first week.",
    ],
    tasks: [
      "Uproot seedlings from nursery",
      "Transplant at correct spacing",
      "Fill gaps after one week",
      "Record transplanting date",
    ],
    inputs: ["Nursery seedlings", "Marker rope or transplanter", "Labour team"],
    costs: [
      "Transplanting labour or machine hire",
      "Seedling transport",
      "Gap-filling labour",
    ],
  },
  {
    objective:
      "Keep water at the depth the crop needs at each growth phase, without waste or stress.",
    activities: [
      "Maintain shallow water after transplanting.",
      "Drain and re-wet fields as your local advisory suggests.",
      "Avoid water stress at flowering.",
      "Check the water level in the field regularly.",
    ],
    tasks: [
      "Check field water level",
      "Inspect channels and outlets",
      "Record irrigation dates",
      "Plan drainage before heavy rain",
    ],
    inputs: [
      "Canal, borewell or tank water",
      "Pump set and fuel or electricity",
      "Water-level marker",
    ],
    costs: [
      "Electricity or diesel for pumping",
      "Water charges",
      "Channel maintenance labour",
    ],
  },
  {
    objective:
      "Feed the crop based on soil-test results so growth is steady and money is not wasted.",
    activities: [
      "Use your soil-test report to plan nutrients.",
      "Apply nutrients in splits at the stages advised locally.",
      "Look for leaf colour changes that may show a deficiency.",
      "Keep a record of what was applied and when.",
    ],
    tasks: [
      "Review soil-test report",
      "Plan split applications",
      "Inspect leaf colour",
      "Log applications in farm diary",
    ],
    inputs: [
      "Fertilisers recommended for your soil test",
      "Organic manure or compost",
      "Application tools",
    ],
    costs: ["Fertiliser purchase", "Application labour", "Transport of inputs"],
  },
  {
    objective:
      "Find pests and diseases early and act on local guidance before losses grow.",
    activities: [
      "Walk the field every few days and inspect leaves and stems.",
      "Identify the problem before choosing any treatment.",
      "Ask KVK / ANGRAU or your local officer for advice.",
      "Use safe handling and protective gear for any spray.",
    ],
    tasks: [
      "Scout field for pests",
      "Photograph and identify symptoms",
      "Get local expert advice",
      "Record any treatment",
    ],
    inputs: [
      "Crop protection products advised by experts",
      "Sprayer and protective gear",
      "Pheromone or light traps, if used",
    ],
    costs: [
      "Crop protection products",
      "Sprayer hire or repair",
      "Spraying labour",
    ],
  },
  {
    objective:
      "Harvest at the right maturity, dry the grain properly and prepare it for sale.",
    activities: [
      "Check grain maturity before harvesting.",
      "Drain the field about a week before harvest, as advised locally.",
      "Harvest, thresh and clean the grain.",
      "Dry grain to a safe moisture level before storage or sale.",
    ],
    tasks: [
      "Check grain maturity",
      "Arrange harvester or labour",
      "Dry and clean the grain",
      "Compare market prices",
    ],
    inputs: [
      "Combine harvester or sickles",
      "Tarpaulins and drying space",
      "Bags and storage space",
    ],
    costs: [
      "Harvesting and threshing charges",
      "Bags and storage",
      "Transport to market",
    ],
  },
];

// Used if the parent passes more stages than STAGE_DATA has entries
const DEFAULT_DATA = {
  objective:
    "Understand the goals and field observations for this stage. Follow region-, season- and variety-specific recommendations.",
  activities: [
    "Observe crop growth and record field conditions.",
    "Check soil moisture and water availability.",
    "Monitor pests and diseases regularly.",
    "Consult local KVK / ANGRAU guidance before applying inputs.",
  ],
  tasks: [
    "Record field observations",
    "Check irrigation and moisture",
    "Inspect crop for pests",
    "Update farm diary",
  ],
  inputs: ["Seeds, nutrients, crop protection and irrigation inputs"],
  costs: ["Labour", "Inputs", "Irrigation", "Transport"],
};

/* Small reusable horizontal progress bar */
function ProgressBar({ percent, label }) {
  return (
    <div className="mp-progress-wrap">
      <div className="mp-progress-head">
        <b>{label}</b>
        <span className="mp-status">{percent}%</span>
      </div>
      <div
        className="mp-progress"
        role="progressbar"
        aria-valuenow={percent}
        aria-valuemin={0}
        aria-valuemax={100}
      >
        <i style={{ width: `${percent}%` }} />
      </div>
    </div>
  );
}

export default function CropJourney({
  crop,
  tab,
  setTab,
  stageTab,
  setStageTab,
  selectedStage, // start this as null in the parent: useState(null)
  setSelectedStage,
  done,
  setDone,
  setForm,
  setModal,
  search,
  setSearch,
  lang,
  setLang,
  notify,
  stages,
  progress,
  totalExpense,
  go,
  level,
}) {
  // { [stageIndex]: [true, false, true, ...] } -> ticked activities per stage
  const [tasksDone, setTasksDone] = useState({});

  const toggleTask = (stageIndex, taskIndex) =>
    setTasksDone((old) => {
      const row = [...(old[stageIndex] || [])];
      row[taskIndex] = !row[taskIndex];
      return { ...old, [stageIndex]: row };
    });

  const stagePercent = (i) => {
    if (done.includes(i)) return 100;
    const total = (STAGE_DATA[i] || DEFAULT_DATA).tasks.length;
    const ticked = (tasksDone[i] || []).filter(Boolean).length;
    return Math.round((ticked / total) * 100);
  };

  // Click a stage: open it. Click the same stage again: close it.
  const selectStage = (i) => {
    setSelectedStage(selectedStage === i ? null : i);
    setStageTab("Guide");
  };

  // The panel that opens directly under the selected stage
  const renderStageDetail = (s, i) => {
    const info = STAGE_DATA[i] || DEFAULT_DATA;
    const ticks = tasksDone[i] || [];
    const ticked = ticks.filter(Boolean).length;
    const percent = stagePercent(i);

    return (
      <section className="mp-card mp-detail-card mp-detail-inline">
        <div className="mp-detail-hero">
          <div>
            <small>Current Stage Details</small>
            <h2>{s.name}</h2>
            <span>{s.period}</span>
          </div>
          <b>{crop.emoji}</b>
        </div>

        {/* Progress bar for THIS stage */}
        <ProgressBar percent={percent} label="Stage progress" />
        <p className="mp-progress-note">
          {done.includes(i)
            ? "Stage completed"
            : `${ticked} of ${info.tasks.length} activities done`}
        </p>

        <div className="mp-tabs mp-inner-tabs">
          {["Guide", "Activities", "Inputs", "Costs"].map((t) => (
            <button
              className={stageTab === t ? "active" : ""}
              onClick={() => setStageTab(t)}
              key={t}
            >
              {t}
            </button>
          ))}
        </div>

        {stageTab === "Guide" && (
          <div className="mp-detail-content">
            <h3>
              <BookOpen /> Objective
            </h3>
            <p>{info.objective}</p>
            <h3>
              <ClipboardList /> Key Activities
            </h3>
            <ul>
              {info.activities.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="mp-note">
              No universal fertilizer or pesticide dose is prescribed here.
              Follow soil-test results and verified local recommendations.
            </p>
          </div>
        )}

        {stageTab === "Activities" && (
          <div className="mp-detail-content">
            <h3>Activities checklist</h3>
            {info.tasks.map((x, j) => (
              <label className="mp-task" key={x}>
                <input
                  type="checkbox"
                  checked={!!ticks[j]}
                  onChange={() => toggleTask(i, j)}
                />
                {x}
              </label>
            ))}
            <Button secondary onClick={() => setModal("task")}>
              <Plus /> Add activity
            </Button>
          </div>
        )}

        {stageTab === "Inputs" && (
          <div className="mp-detail-content">
            <h3>Inputs checklist</h3>
            <ul>
              {info.inputs.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            <p className="mp-note">
              Select products only after checking local recommendations.
            </p>
            {canOpen(level || "expert", "inventory") && (
              <Button secondary onClick={() => go("inventory")}>
                Open inventory
              </Button>
            )}
          </div>
        )}

        {stageTab === "Costs" && (
          <div className="mp-detail-content">
            <h3>Stage costs</h3>
            <p>Expenses to record for this stage:</p>
            <ul>
              {info.costs.map((x) => (
                <li key={x}>{x}</li>
              ))}
            </ul>
            {canOpen(level || "expert", "finance") && (
              <Button secondary onClick={() => go("finance")}>
                Open expense tracker
              </Button>
            )}
          </div>
        )}

        <div className="mp-detail-actions">
          <Button
            onClick={() =>
              setDone((old) =>
                old.includes(i) ? old.filter((x) => x !== i) : [...old, i],
              )
            }
          >
            <Check /> {done.includes(i) ? "Mark Pending" : "Mark Completed"}
          </Button>
          <Button secondary onClick={() => go("calendar")}>
            <CalendarDays /> Schedule
          </Button>
        </div>
      </section>
    );
  };

  return (
    <>
      <div className="mp-page-title">
        <div>
          <h1>
            {crop.emoji} {crop.name} Farming
          </h1>
          <p>పంట సాగు పూర్తి మార్గదర్శిని</p>
        </div>
        <button
          className="mp-lang"
          onClick={() => setLang(lang === "English" ? "తెలుగు" : "English")}
        >
          EN | తెలుగు
        </button>
      </div>

      <div className="mp-tabs">
        {["Overview", "Stages", "Calendar", "Expenses"].map((t) => (
          <button
            className={tab === t ? "active" : ""}
            onClick={() => setTab(t)}
            key={t}
          >
            {t}
          </button>
        ))}
      </div>

      {tab === "Overview" && (
        <>
          <div className="mp-guide-hero">
            <div>
              <b>Complete {crop.name} Farming Guide</b>
              <strong>(Seed to Market)</strong>
              <p>పంట సాగు పూర్తి సమాచారం</p>
              <button
                onClick={() =>
                  notify(
                    "Video lessons are not connected in this frontend demo",
                  )
                }
              >
                <Play size={14} /> Watch Overview
              </button>
            </div>
            <span>{crop.emoji}</span>
          </div>

          <div className="mp-section-head">
            <h2>Farming Journey ({stages.length} Stages)</h2>
            <span className="mp-status">{progress}% Completed</span>
          </div>

          {/* Overall progress bar */}
          <div
            className="mp-progress"
            role="progressbar"
            aria-valuenow={progress}
            aria-valuemin={0}
            aria-valuemax={100}
          >
            <i style={{ width: `${progress}%` }} />
          </div>
          <p className="mp-progress-note">
            {done.length} of {stages.length} stages completed
          </p>

          {selectedStage === null && (
            <p className="mp-hint">
              Tap a stage to open its details right below it.
            </p>
          )}

          <div className="mp-card mp-stage-list">
            {stages.map((s, i) => (
              <React.Fragment key={s.name}>
                <button
                  className={`mp-stage ${selectedStage === i ? "selected" : ""}`}
                  onClick={() => selectStage(i)}
                >
                  <span
                    className={`mp-stage-marker ${done.includes(i) ? "checked" : ""}`}
                  >
                    {done.includes(i) ? (
                      <Check size={15} />
                    ) : (
                      <Circle size={19} />
                    )}
                  </span>
                  <span className="mp-stage-copy">
                    <b>
                      {i + 1}. {s.name}
                    </b>
                    <small className={done.includes(i) ? "green" : ""}>
                      {done.includes(i)
                        ? "✓ Completed"
                        : i === selectedStage
                          ? "• In Progress"
                          : "• Upcoming"}
                    </small>
                  </span>
                  {selectedStage === i ? <ChevronDown /> : <ChevronRight />}
                </button>

                {/* Details open right under the selected stage */}
                {selectedStage === i && renderStageDetail(s, i)}
              </React.Fragment>
            ))}
          </div>
        </>
      )}

      {tab === "Stages" && (
        <section className="mp-card mp-content-card">
          <input
            className="mp-search-input"
            placeholder="Search stages..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
          {stages
            .filter((s) => s.name.toLowerCase().includes(search.toLowerCase()))
            .map((s) => (
              <div className="mp-finance-row" key={s.name}>
                {s.name}
                <b>{s.status}</b>
              </div>
            ))}
        </section>
      )}

      {tab === "Calendar" && (
        <section className="mp-card mp-content-card">
          <h2>Crop Calendar</h2>
          {stages.map((s, i) => (
            <div className="mp-calendar-row" key={s.name}>
              <span>STEP {i + 1}</span>
              <b>{s.name}</b>
              <small>{s.status}</small>
            </div>
          ))}
        </section>
      )}

      {tab === "Expenses" && (
        <section className="mp-card mp-content-card">
          <h2>Crop Expenses</h2>
          <p>
            Expenses entered for this farm: ₹
            {totalExpense.toLocaleString("en-IN")}
          </p>
          <Button
            onClick={() => {
              setForm({ name: "", amount: "" });
              setModal("expense");
            }}
          >
            <Plus /> Add expense
          </Button>
        </section>
      )}
    </>
  );
}
