import React from "react";
import {
  Plus,
  Trash2,
} from "lucide-react";
import { Button } from "../../components/FormControls.jsx";

export default function Inventory({ inventory, setInventory, setForm, setModal }) {
  return (
    <section className="mp-card mp-content-card">
      <h1>Farm Inventory</h1>
      <p>
        Track input stock locally. Update quantities when you buy or use
        farm inputs.
      </p>
      <Button
        onClick={() => {
          setForm({
            name: "",
            quantity: "",
            unit: "Kg",
            date: new Date().toISOString().slice(0, 10),
          });
          setModal("inventory");
        }}
      >
        <Plus /> Add inventory item
      </Button>
      {inventory.length === 0 ? (
        <p className="mp-note">
          No stock items yet. Add seeds, nutrients, tools or crop protection
          products you already use.
        </p>
      ) : (
        inventory.map((x) => (
          <div className="mp-record-row" key={x.id}>
            <div>
              <b>{x.name}</b>
              <small>{x.date}</small>
            </div>
            <strong>
              {x.quantity} {x.unit}
            </strong>
            <button
              onClick={() =>
                setInventory((old) => old.filter((y) => y.id !== x.id))
              }
            >
              <Trash2 />
            </button>
          </div>
        ))
      )}
    </section>
  );
}
