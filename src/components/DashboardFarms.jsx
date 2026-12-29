import React from "react";
import { Sprout, MapPin, Plus, ChevronRight, Leaf } from "lucide-react";
import "./DashboardFarms.css";

/**
 * Shows the farms registered on the My Farms page.
 * Props:
 *   farms      - the same array My Farms uses
 *   onViewAll  - function that opens the My Farms page
 *   onAdd      - (optional) function that opens My Farms ready to add a farm
 *   limit      - how many farms to preview (default 3)
 */
export default function DashboardFarms({ farms = [], onViewAll, onAdd, limit = 3 }) {
  const registered = farms.length;
  // A farm counts as active unless it was marked "Inactive"
  const active = farms.filter((f) => f.status !== "Inactive").length;
  const acres = farms.reduce((sum, f) => sum + (Number(f.area) || 0), 0);
  const preview = farms.slice(0, limit);

  return (
    <section className="df-card" aria-label="Your farms">
      <div className="df-head">
        <div>
          <div className="df-eyebrow">YOUR FARMS</div>
          <h2>Registered &amp; Active Farms</h2>
        </div>
        {onViewAll && registered > 0 && (
          <button type="button" className="df-link" onClick={onViewAll}>
            View all <ChevronRight size={15} />
          </button>
        )}
      </div>

      <div className="df-stats">
        <div className="df-stat">
          <strong>{registered}</strong>
          <span>Registered</span>
        </div>
        <div className="df-stat df-stat-active">
          <strong>{active}</strong>
          <span>Active</span>
        </div>
        <div className="df-stat">
          <strong>{acres.toLocaleString("en-IN", { maximumFractionDigits: 2 })}</strong>
          <span>Total acres</span>
        </div>
      </div>

      {registered > 0 ? (
        <ul className="df-list">
          {preview.map((farm) => (
            <li className="df-item" key={farm.id}>
              <span className="df-avatar"><Sprout size={18} /></span>
              <div className="df-info">
                <b>{farm.farm}</b>
                <small><MapPin size={12} /> {farm.location}</small>
                <div className="df-tags">
                  <span><Leaf size={11} /> {farm.soil}</span>
                  <span>{farm.irrigation}</span>
                  <span>{farm.water}</span>
                </div>
              </div>
              <div className="df-side">
                <strong>{Number(farm.area || 0).toLocaleString("en-IN")}</strong>
                <small>acres</small>
                <em className={farm.status === "Inactive" ? "df-badge off" : "df-badge"}>
                  {farm.status === "Inactive" ? "Inactive" : "Active"}
                </em>
              </div>
            </li>
          ))}
          {registered > limit && (
            <li className="df-more">+ {registered - limit} more {registered - limit === 1 ? "farm" : "farms"}</li>
          )}
        </ul>
      ) : (
        <div className="df-empty">
          <p>No farms yet. Register a farm and it will appear here.</p>
          {(onAdd || onViewAll) && (
            <button type="button" className="df-add" onClick={onAdd || onViewAll}>
              <Plus size={16} /> Add your first farm
            </button>
          )}
        </div>
      )}
    </section>
  );
}