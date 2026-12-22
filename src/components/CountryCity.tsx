"use client";

import { useEffect, useId, useMemo, useRef, useState } from "react";

/** Countries most of our visitors pick, shown first. Names match public/geo/countries.json. */
const COMMON = ["India", "Bangladesh", "Sri Lanka", "United Arab Emirates", "United Kingdom", "Vietnam", "Pakistan", "Indonesia", "Cambodia", "Turkey", "United States"];

// Loaded once per visit and shared by every form on the page.
let countriesCache: Promise<[string, string][]> | null = null;
const citiesCache = new Map<string, Promise<string[]>>();
const loadCountries = () => (countriesCache ??= fetch("/geo/countries.json").then((r) => r.json()).catch(() => ((countriesCache = null), [])));
const loadCities = (code: string) => {
  if (!citiesCache.has(code)) citiesCache.set(code, fetch(`/geo/${code}.json`).then((r) => (r.ok ? r.json() : [])).catch(() => []));
  return citiesCache.get(code)!;
};

type Props = {
  /** Country chosen when the form opens. */
  defaultCountry?: string;
  required?: boolean;
  /** Error messages from the form, shown under each field. */
  errors?: { country?: string; city?: string };
  /** Extra class on each field, e.g. "full" to span the form's two columns. */
  className?: string;
};

/**
 * Country dropdown (every country, the common ones first) and City dropdown for the chosen country.
 * The City box lists that country's cities as you type, and still accepts a town that is not on the list.
 * Sends `country` and `city` with the form. City lists: GeoNames (CC BY 4.0), built by src/scripts/build-geo.mjs.
 */
export function CountryCity({ defaultCountry = "India", required = true, errors = {}, className = "" }: Props) {
  const id = useId();
  const [countries, setCountries] = useState<[string, string][]>([]);
  const [country, setCountry] = useState(defaultCountry);
  const [cities, setCities] = useState<string[]>([]);
  const [city, setCity] = useState("");
  // The lists load when the form comes near the screen (or is used), not while the page itself is loading.
  const [active, setActive] = useState(false);
  const selectRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    const el = selectRef.current;
    if (!el || typeof IntersectionObserver === "undefined") return setActive(true);
    const io = new IntersectionObserver((entries) => { if (entries.some((e) => e.isIntersecting)) { setActive(true); io.disconnect(); } }, { rootMargin: "600px 0px" });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    if (active) loadCountries().then(setCountries);
  }, [active]);

  const code = countries.find(([, n]) => n === country)?.[0];
  useEffect(() => {
    let live = true;
    setCities([]);
    if (code) loadCities(code).then((c) => live && setCities(c));
    return () => { live = false; };
  }, [code]);

  /**
   * Suggestions for what has been typed, at most 50: names that start with it first, then names that contain it.
   * (India alone has over 6,000 towns; putting them all in the page made it slow on phones.)
   */
  const q = city.trim().toLowerCase();
  const suggestions = useMemo(() => {
    if (!q || !cities.length) return [];
    const starts: string[] = [];
    const contains: string[] = [];
    for (const c of cities) {
      const l = c.toLowerCase();
      if (l.startsWith(q)) { if (starts.push(c) >= 50) break; }
      else if (contains.length < 50 && l.includes(q)) contains.push(c);
    }
    return starts.concat(contains).slice(0, 50);
  }, [cities, q]);

  const common = COMMON.map((n) => countries.find(([, x]) => x === n)).filter(Boolean) as [string, string][];
  const req = required && <span className="req" aria-hidden="true">*</span>;
  const fld = `fld${className ? ` ${className}` : ""}`;

  return (
    <>
      <label className={fld}>
        <span>Country {req}</span>
        <select
          ref={selectRef}
          name="country"
          value={country}
          onFocus={() => setActive(true)}
          required={required}
          autoComplete="country-name"
          aria-invalid={!!errors.country}
          onChange={(e) => { setCountry(e.target.value); setCity(""); }}
        >
          {/* Before the list loads, keep the default so the form still sends a country. */}
          {!countries.length && <option>{country}</option>}
          {common.length > 0 && (
            <optgroup label="Common">
              {common.map(([c, n]) => <option key={`c-${c}`} value={n}>{n}</option>)}
            </optgroup>
          )}
          {countries.length > 0 && (
            <optgroup label="All countries">
              {countries.map(([c, n]) => <option key={c} value={n}>{n}</option>)}
            </optgroup>
          )}
        </select>
        {errors.country && <span className="err">{errors.country}</span>}
      </label>
      <label className={fld}>
        <span>City {req}</span>
        <input
          name="city"
          type="text"
          list={`${id}-cities`}
          value={city}
          onChange={(e) => setCity(e.target.value)}
          required={required}
          autoComplete="address-level2"
          placeholder={cities.length ? "Choose your city" : "Type your city"}
          className="city-input"
          aria-invalid={!!errors.city}
        />
        <datalist id={`${id}-cities`}>
          {suggestions.map((c) => <option key={c} value={c} />)}
        </datalist>
        {errors.city && <span className="err">{errors.city}</span>}
      </label>
    </>
  );
}
