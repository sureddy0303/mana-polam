import React, { useEffect, useState } from "react";
import { useT } from "../../i18n.js";
import {
  UserRound,
  Phone,
  Mail,
  MapPin,
  Lock,
  Eye,
  EyeOff,
  ShieldCheck,
} from "lucide-react";
import { Input, AuthShell } from "../../utils.jsx";

export default function AuthScreen({
  screen,
  setScreen,
  farmer,
  form,
  setForm,
  showPassword,
  setShowPassword,
  notify,
  setF,
  enterApp,
  Header,
  Footer,
}) {
  const t = useT();
  const isRegister = screen === "register";
  const [locBusy, setLocBusy] = useState(false);

  /* Ask the phone for the farm location. Falls back to typing the village. */
  const findLocation = () => {
    if (!navigator.geolocation) return notify(t("Location access was denied. You can type your village instead."));
    setLocBusy(true);
    navigator.geolocation.getCurrentPosition(
      async ({ coords }) => {
        const { latitude: lat, longitude: lng } = coords;
        let place = `${lat.toFixed(3)}, ${lng.toFixed(3)}`;
        try {
          const r = await fetch(`https://nominatim.openstreetmap.org/reverse?format=json&zoom=12&lat=${lat}&lon=${lng}`);
          const a = (await r.json()).address || {};
          place = a.village || a.town || a.suburb || a.city || a.county || place;
        } catch {}
        setForm((old) => ({ ...old, village: place }));
        setF("location", place); setF("lat", lat); setF("lng", lng);
        setLocBusy(false);
        notify(`${t("Location saved")}: ${place}`);
      },
      () => { setLocBusy(false); notify(t("Location access was denied. You can type your village instead.")); },
      { enableHighAccuracy: false, timeout: 12000 },
    );
  };
  useEffect(() => { if (isRegister) findLocation(); }, [isRegister]); // ask once when registration opens

  const submit = () => {
    const password = String(form.password ?? "");
    if (isRegister) {
      const phone = String(form.phone ?? "").replace(/\s+/g, "").trim();
      const name = String(form.name ?? "").trim();
      const email = String(form.email ?? "").trim();
      if (!name) return notify("Please enter your full name");
      if (!/^\d{10}$/.test(phone))
        return notify("Enter a valid 10-digit mobile number");
      if (email && !/^\S+@\S+\.\S+$/.test(email))
        return notify("Enter a valid email address");
      if (password.length < 6)
        return notify("Password must be at least 6 characters");
      if (password !== form.confirm)
        return notify("Password and confirm password do not match");
      const village = String(form.village ?? "").trim();
      try {
        localStorage.setItem(
          "mp_demo_account",
          JSON.stringify({ name, phone, email, password }),
        );
        setF("name", name);
        setF("phone", phone);
        if (email) setF("email", email);
        if (village) setF("location", village);
        setForm({});
        setScreen("level");
        notify("Registration successful. Choose your farming level.");
      } catch {
        notify("Could not save account in this browser. Check storage settings.");
      }
      return;
    }

    // login: mobile number or email
    const id = String(form.id ?? "").replace(/\s+/g, "").trim();
    if (!id) return notify("Enter your mobile number or email");
    if (password.length < 6)
      return notify("Password must be at least 6 characters");
    let account = null;
    try {
      account = JSON.parse(localStorage.getItem("mp_demo_account") || "null");
    } catch {}
    const idOk =
      account &&
      (account.phone === id ||
        (account.email && account.email.toLowerCase() === id.toLowerCase()));
    if (!idOk || account.password !== password) {
      return notify(
        "No matching demo account. Register first or check your details.",
      );
    }
    setF("name", account.name);
    setF("phone", account.phone);
    if (account.email) setF("email", account.email);
    enterApp();
    notify("Login successful");
  };

  const eye = (
    <button
      type="button"
      className="mx-eye"
      onClick={() => setShowPassword(!showPassword)}
      aria-label={showPassword ? "Hide password" : "Show password"}
    >
      {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
    </button>
  );
  const set = (k) => (v) => setForm({ ...form, [k]: v });

  return (
    <div className="mx-onboarding">
      <AuthShell
        HeaderComponent={Header}
        FooterComponent={Footer}
        backable
        title={isRegister ? "Create Account" : "Welcome Back"}
        sub={
          isRegister
            ? "Join Mana Polam and start your farming journey."
            : "Login to your Mana Polam account"
        }
        button={isRegister ? "Register" : "Login"}
        action={submit}
        foot={
          <button
            className="mx-link"
            onClick={() => {
              setForm({});
              setScreen(isRegister ? "login" : "register");
            }}
          >
            {isRegister ? (
              <>
                Already have an account? <b>Login</b>
              </>
            ) : (
              <>
                Don't have an account? <b>Register</b>
              </>
            )}
          </button>
        }
      >
        {isRegister ? (
          <>
            <Input
              icon={UserRound}
              label="Full Name"
              placeholder="Enter your full name"
              value={form.name}
              onChange={set("name")}
            />
            <Input
              icon={Phone}
              label="Mobile Number"
              placeholder="Enter mobile number"
              inputMode="numeric"
              maxLength={10}
              value={form.phone}
              onChange={set("phone")}
            />
            <Input
              icon={Mail}
              label="Email"
              type="email"
              placeholder="Enter email address (optional)"
              value={form.email}
              onChange={set("email")}
            />
            <Input
              icon={MapPin}
              label="Village"
              placeholder="Enter your village"
              value={form.village}
              onChange={set("village")}
            />
            <button type="button" className="fx-btn alt fx-loc" onClick={findLocation} disabled={locBusy}>
              <MapPin size={18} /> {locBusy ? t("Finding your location...") : t("Use my location")}
            </button>
            <Input
              icon={Lock}
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={form.password}
              onChange={set("password")}
            >
              {eye}
            </Input>
            <Input
              icon={Lock}
              label="Confirm Password"
              type={showPassword ? "text" : "password"}
              placeholder="Confirm password"
              value={form.confirm}
              onChange={set("confirm")}
            />
          </>
        ) : (
          <>
            <Input
              icon={Phone}
              label="Mobile Number or Email"
              placeholder="Enter mobile or email"
              value={form.id}
              onChange={set("id")}
            />
            <Input
              icon={Lock}
              label="Password"
              type={showPassword ? "text" : "password"}
              placeholder="Enter password"
              value={form.password}
              onChange={set("password")}
            >
              {eye}
            </Input>
            <button
              type="button"
              className="mx-forgot"
              onClick={() =>
                notify("Password reset needs the backend. Re-register in demo mode.")
              }
            >
              Forgot Password?
            </button>
          </>
        )}
        <div className="mx-note">
          <ShieldCheck size={16} /> Demo mode: account details stay in this
          browser only.
        </div>
      </AuthShell>
    </div>
  );
}
