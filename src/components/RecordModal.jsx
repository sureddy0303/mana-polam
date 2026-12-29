import React from "react";
import { X, Save } from "lucide-react";
import { Select, Button } from "../components/FormControls.jsx";
import { Input } from "../utils.jsx";

const today = () => {
  const now = new Date();
  const local = new Date(now.getTime() - now.getTimezoneOffset() * 60000);
  return local.toISOString().slice(0, 10);
};

const expenseCategories = [
  "Seeds & nursery",
  "Fertilizers",
  "Pesticides & crop protection",
  "Labour",
  "Irrigation & electricity",
  "Machinery & equipment",
  "Land preparation",
  "Transport",
  "Harvesting",
  "Packaging & storage",
  "Land rent",
  "Other",
];

const quantityUnits = [
  "Kg",
  "Quintal",
  "Tonnes",
  "Litres",
  "Millilitres",
  "Bags",
  "Packets",
  "Hours",
  "Days",
  "Acres",
  "Units",
];

export default function RecordModal({
  setTasks,
  setExpenses,
  setHarvests,
  setSales,
  setInventory,
  form = {},
  setForm,
  modal,
  setModal,
  notify,
  cropNames = [],
}) {
  if (!modal) return null;

  const close = () => setModal("");
  const update = (key, value) => setForm((old) => ({ ...old, [key]: value }));

  const save = () => {
    if (modal === "task") {
      if (!String(form.name || "").trim())
        return notify?.("Please enter a task name");
      setTasks((old) => [
        ...old,
        {
          id: Date.now(),
          name: form.name.trim(),
          done: false,
          due: form.due || "",
          priority: form.priority || "Medium",
          crop: form.crop || "",
        },
      ]);
    } else if (modal === "expense") {
      const amount = Number(form.amount);
      if (!String(form.name || "").trim())
        return notify?.("Please enter the expense item");
      if (!Number.isFinite(amount) || amount <= 0)
        return notify?.("Please enter a valid amount");
      if (!form.date) return notify?.("Please select the expense date");
      setExpenses((old) => [
        {
          id: Date.now(),
          name: form.name.trim(),
          category: form.category || "Other",
          quantity: form.quantity === "" ? "" : Number(form.quantity),
          unit: form.unit || "Units",
          amount,
          date: form.date,
          description: String(form.description || "").trim(),
          crop: form.crop || cropNames[0] || "",
        },
        ...old,
      ]);
    } else if (modal === "harvest") {
      if (!form.quantity || Number(form.quantity) <= 0)
        return notify?.("Please enter harvest quantity");
      setHarvests((old) => [
        { id: Date.now(), ...form, crop: form.crop || cropNames[0] || "" },
        ...old,
      ]);
    } else if (modal === "sale") {
      if (!form.amount || Number(form.amount) <= 0)
        return notify?.("Please enter a valid sale amount");
      setSales((old) => [
        {
          id: Date.now(),
          ...form,
          crop: form.crop || cropNames[0] || "",
          amount: Number(form.amount),
        },
        ...old,
      ]);
    } else if (modal === "inventory") {
      if (
        !String(form.name || "").trim() ||
        !form.quantity ||
        Number(form.quantity) <= 0
      )
        return notify?.("Please enter item name and quantity");
      setInventory((old) => [{ id: Date.now(), ...form }, ...old]);
    }

    setModal("");
    setForm({});
    notify?.("Record saved on this device");
  };

  const cropSelect = cropNames.length ? (
    <Select
      label="Crop"
      value={form.crop || cropNames[0]}
      onChange={(v) => update("crop", v)}
      options={cropNames}
    />
  ) : null;

  return (
    <div
      className="mp-modal-backdrop"
      onMouseDown={(event) => event.target === event.currentTarget && close()}
    >
      <section
        className="mp-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mp-record-modal-title"
      >
        <button
          type="button"
          className="mp-modal-close"
          onClick={close}
          aria-label="Close"
        >
          <X />
        </button>
        <h2 id="mp-record-modal-title">
          {modal === "task"
            ? "Add Task"
            : modal === "expense"
              ? "Add Farm Expense"
              : modal === "harvest"
                ? "Record Harvest"
                : modal === "sale"
                  ? "Record Sale"
                  : "Add Inventory Item"}
        </h2>

        {modal === "task" ? (
          <>
            <Input
              label="Task name / పని పేరు"
              value={form.name || ""}
              onChange={(v) => update("name", v)}
            />
            <Input
              label="Due date"
              type="date"
              value={form.due || ""}
              onChange={(v) => update("due", v)}
            />
            <Select
              label="Priority"
              value={form.priority || "Medium"}
              onChange={(v) => update("priority", v)}
              options={["High", "Medium", "Low"]}
            />
            {cropSelect}
          </>
        ) : modal === "expense" ? (
          <div className="mp-expense-form">
            <Select
              label="Expense category / ఖర్చు రకం"
              value={form.category || "Seeds & nursery"}
              onChange={(v) => update("category", v)}
              options={expenseCategories}
            />
            <Input
              label="Item or expense name / ఖర్చు పేరు"
              value={form.name || ""}
              onChange={(v) => update("name", v)}
            />
            <div className="mp-expense-form-row">
              <Input
                label="Quantity (optional) / పరిమాణం"
                type="number"
                value={form.quantity ?? ""}
                onChange={(v) => update("quantity", v)}
              />
              <Select
                label="Unit / యూనిట్"
                value={form.unit || "Kg"}
                onChange={(v) => update("unit", v)}
                options={quantityUnits}
              />
            </div>
            <Input
              label="Amount (₹) / మొత్తం"
              type="number"
              value={form.amount || ""}
              onChange={(v) => update("amount", v)}
            />
            <Input
              label="Expense date / తేదీ"
              type="date"
              value={form.date || today()}
              onChange={(v) => update("date", v)}
            />
            {cropSelect}
            <Input
              label="Notes (optional) / వివరాలు"
              value={form.description || ""}
              onChange={(v) => update("description", v)}
            />
          </div>
        ) : (
          <>
            <Input
              label="Description / Item"
              value={form.name || ""}
              onChange={(v) => update("name", v)}
            />
            <Input
              label={modal === "inventory" ? "Quantity" : "Quantity"}
              type="number"
              value={form.quantity || ""}
              onChange={(v) => update("quantity", v)}
            />
            {modal === "inventory" && (
              <Select
                label="Unit"
                value={form.unit || "Kg"}
                onChange={(v) => update("unit", v)}
                options={quantityUnits}
              />
            )}
            <Input
              label="Date"
              type="date"
              value={form.date || today()}
              onChange={(v) => update("date", v)}
            />
            {(modal === "harvest" || modal === "sale") && cropSelect}
            {modal === "harvest" && (
              <Select
                label="Grade"
                value={form.grade || "A"}
                onChange={(v) => update("grade", v)}
                options={["A", "B", "C"]}
              />
            )}
            {modal === "harvest" && (
              <Select
                label="Unit"
                value={form.unit || "Quintal"}
                onChange={(v) => update("unit", v)}
                options={["Quintal", "Kg", "Tonnes"]}
              />
            )}
            {modal === "sale" && (
              <Input
                label="Sale total (₹)"
                type="number"
                value={form.amount || ""}
                onChange={(v) => update("amount", v)}
              />
            )}
          </>
        )}

        <div className="mp-modal-actions">
          <Button onClick={save}>
            <Save /> Save Record
          </Button>
        </div>
      </section>
    </div>
  );
}
