import React from "react";
import { ChevronRight } from "lucide-react";

export function Input({
  label,
  value,
  onChange,
  type = "text",
  placeholder = "",
  icon: Icon,
  hint,
  children,
  ...props
}) {
  return (
    <label className={`mp-field ${Icon ? "has-icon" : ""}`}>
      {label && <span>{label}</span>}
      <span className="mx-input-wrap">
        {Icon && <Icon size={18} className="mx-input-icon" />}
        <input
          {...props}
          type={type}
          value={value ?? ""}
          placeholder={placeholder || label || ""}
          onChange={(e) => onChange?.(e.target.value)}
        />
        {children}
      </span>
      {hint && <em className="mx-hint">{hint}</em>}
    </label>
  );
}

export function AuthShell({
  title,
  sub,
  children,
  button,
  action,
  foot,
  backable,
  HeaderComponent,
  FooterComponent,
  wide = false,
}) {
  return (
    <>
      {typeof HeaderComponent === "function" && (
        <HeaderComponent backable={backable} />
      )}

      <main className="mx-auth">
        <section className={`mx-auth-card ${wide ? "wide" : ""}`}>
          <div className="mx-auth-mark">
            <img src="/images/ui/logo.svg" alt="" width="54" height="54" />
            <b>Mana Polam</b>
          </div>
          <h2>{title}</h2>
          {sub && <p className="mx-auth-sub">{sub}</p>}

          <div className="mx-auth-body">{children}</div>

          {button && (
            <button
              type="button"
              className="mx-btn block"
              onClick={action}
            >
              {button}
              <ChevronRight size={18} />
            </button>
          )}

          {foot && <div className="mx-auth-foot">{foot}</div>}
        </section>
      </main>

      {typeof FooterComponent === "function" && <FooterComponent />}
    </>
  );
}
