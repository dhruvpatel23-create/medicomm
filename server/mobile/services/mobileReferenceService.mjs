import { HttpError } from "../../security.mjs";
import { countries as ISO_COUNTRIES } from "../../../src/data/countries.js";

const SEED_STATES_CITIES = {
  IN: {
    "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Kurnool", "Nellore"],
    "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Pasighat"],
    "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat"],
    "Bihar": ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga"],
    "Chandigarh": ["Chandigarh"],
    "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur"],
    "Delhi": ["New Delhi", "Delhi"],
    "Goa": ["Panaji", "Margao", "Vasco da Gama"],
    "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar", "Gandhinagar"],
    "Haryana": ["Gurugram", "Faridabad", "Rohtak", "Hisar", "Panipat"],
    "Himachal Pradesh": ["Shimla", "Dharamshala", "Mandi", "Solan"],
    "Jammu & Kashmir": ["Srinagar", "Jammu"],
    "Jharkhand": ["Ranchi", "Jamshedpur", "Dhanbad"],
    "Karnataka": ["Bengaluru", "Mysuru", "Mangaluru", "Hubballi", "Belagavi"],
    "Kerala": ["Kochi", "Thiruvananthapuram", "Kozhikode", "Thrissur", "Kottayam"],
    "Ladakh": ["Leh", "Kargil"],
    "Madhya Pradesh": ["Bhopal", "Indore", "Gwalior", "Jabalpur", "Ujjain"],
    "Maharashtra": ["Mumbai", "Pune", "Nagpur", "Nashik", "Aurangabad", "Thane"],
    "Manipur": ["Imphal"],
    "Meghalaya": ["Shillong"],
    "Mizoram": ["Aizawl"],
    "Nagaland": ["Kohima", "Dimapur"],
    "Odisha": ["Bhubaneswar", "Cuttack", "Rourkela", "Berhampur"],
    "Puducherry": ["Puducherry", "Karaikal"],
    "Punjab": ["Ludhiana", "Amritsar", "Jalandhar", "Patiala", "Mohali"],
    "Rajasthan": ["Jaipur", "Jodhpur", "Udaipur", "Kota", "Bikaner", "Ajmer"],
    "Sikkim": ["Gangtok"],
    "Tamil Nadu": ["Chennai", "Coimbatore", "Madurai", "Tiruchirappalli", "Salem", "Vellore"],
    "Telangana": ["Hyderabad", "Warangal", "Nizamabad", "Karimnagar"],
    "Tripura": ["Agartala"],
    "Uttar Pradesh": ["Lucknow", "Kanpur", "Varanasi", "Agra", "Noida", "Meerut", "Prayagraj"],
    "Uttarakhand": ["Dehradun", "Haridwar", "Haldwani", "Rishikesh"],
    "West Bengal": ["Kolkata", "Siliguri", "Durgapur", "Asansol", "Howrah"],
  },
  US: {
    "California": ["Los Angeles", "San Francisco", "San Diego", "San Jose"],
    "New York": ["New York City", "Buffalo", "Rochester"],
    "Texas": ["Houston", "Dallas", "Austin", "San Antonio"],
    "Florida": ["Miami", "Orlando", "Tampa"],
    "Illinois": ["Chicago", "Springfield"],
  },
  GB: {
    "England": ["London", "Manchester", "Birmingham", "Liverpool", "Leeds"],
    "Scotland": ["Edinburgh", "Glasgow", "Aberdeen"],
    "Wales": ["Cardiff", "Swansea"],
    "Northern Ireland": ["Belfast"],
  },
  AE: {
    "Dubai": ["Dubai"],
    "Abu Dhabi": ["Abu Dhabi", "Al Ain"],
    "Sharjah": ["Sharjah"],
  },
  CA: {
    "Ontario": ["Toronto", "Ottawa", "Mississauga"],
    "British Columbia": ["Vancouver", "Victoria"],
    "Quebec": ["Montreal", "Quebec City"],
  },
  AU: {
    "New South Wales": ["Sydney", "Newcastle"],
    "Victoria": ["Melbourne", "Geelong"],
    "Queensland": ["Brisbane", "Gold Coast"],
  },
  NP: {
    "Bagmati": ["Kathmandu", "Lalitpur", "Bhaktapur"],
    "Gandaki": ["Pokhara"],
  },
  BD: {
    "Dhaka": ["Dhaka", "Gazipur"],
    "Chattogram": ["Chattogram"],
  },
  LK: {
    "Western": ["Colombo", "Negombo"],
    "Central": ["Kandy"],
  },
};

const MBBS_BATCHES = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019];

function buildInitialSeed() {
  const countries = ISO_COUNTRIES.map((c) => ({ code: c.code, name: c.name }));
  const states = [];
  const cities = [];
  for (const [countryCode, stateMap] of Object.entries(SEED_STATES_CITIES)) {
    for (const [stateName, cityList] of Object.entries(stateMap)) {
      states.push({ name: stateName, countryCode });
      for (const cityName of cityList) {
        cities.push({ name: cityName, state: stateName, countryCode });
      }
    }
  }
  return { countries, states, cities };
}

/**
 * Mobile App API: Idempotently seed countries, states, and cities into the database.
 */
export function ensureReferenceDataSeeded(database) {
  if (
    Array.isArray(database.referenceCountries) && database.referenceCountries.length > 0
    && Array.isArray(database.referenceStates) && database.referenceStates.length > 0
    && Array.isArray(database.referenceCities) && database.referenceCities.length > 0
  ) {
    return database;
  }
  const seed = buildInitialSeed();
  if (!Array.isArray(database.referenceCountries) || database.referenceCountries.length === 0) {
    database.referenceCountries = seed.countries;
  }
  if (!Array.isArray(database.referenceStates) || database.referenceStates.length === 0) {
    database.referenceStates = seed.states;
  }
  if (!Array.isArray(database.referenceCities) || database.referenceCities.length === 0) {
    database.referenceCities = seed.cities;
  }
  return database;
}

function paginate(items, limit = 100, offset = 0) {
  const safeLimit = Math.min(300, Math.max(1, Number.isFinite(Number(limit)) ? Math.trunc(Number(limit)) : 100));
  const safeOffset = Math.max(0, Number.isFinite(Number(offset)) ? Math.trunc(Number(offset)) : 0);
  return {
    total: items.length,
    limit: safeLimit,
    offset: safeOffset,
    items: items.slice(safeOffset, safeOffset + safeLimit),
  };
}

/**
 * Mobile App API: Country, State, City & MBBS Batch reference service.
 */
export function createMobileReferenceService({ readDatabase, writeDatabase } = {}) {
  const fallbackSeed = buildInitialSeed();

  function getDbLists() {
    const db = readDatabase?.() ?? {};
    return {
      countries: Array.isArray(db.referenceCountries) && db.referenceCountries.length > 0
        ? db.referenceCountries
        : fallbackSeed.countries,
      states: Array.isArray(db.referenceStates) && db.referenceStates.length > 0
        ? db.referenceStates
        : fallbackSeed.states,
      cities: Array.isArray(db.referenceCities) && db.referenceCities.length > 0
        ? db.referenceCities
        : fallbackSeed.cities,
    };
  }

  function getCountries({ search = "", limit = 300, offset = 0 } = {}) {
    const q = String(search ?? "").trim().toLowerCase();
    const { countries } = getDbLists();
    const filtered = countries.filter(
      (c) => !q || c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q),
    );
    return paginate(filtered, limit, offset);
  }

  function getStates({ country = "IN", search = "", limit = 100, offset = 0 } = {}) {
    const cleanCountry = String(country ?? "IN").trim().toUpperCase();
    const q = String(search ?? "").trim().toLowerCase();
    const { states } = getDbLists();
    const filtered = states.filter((s) => {
      if (cleanCountry && cleanCountry !== "ALL" && String(s.countryCode).toUpperCase() !== cleanCountry) {
        return false;
      }
      if (q && !String(s.name).toLowerCase().includes(q)) return false;
      return true;
    });
    return { country: cleanCountry || "IN", ...paginate(filtered, limit, offset) };
  }

  function getCities({ state = "", country = "IN", search = "", limit = 100, offset = 0 } = {}) {
    const cleanState = String(state ?? "").trim().toLowerCase();
    const cleanCountry = String(country ?? "IN").trim().toUpperCase();
    const q = String(search ?? "").trim().toLowerCase();
    const { cities } = getDbLists();
    const filtered = cities.filter((c) => {
      if (cleanCountry && cleanCountry !== "ALL" && String(c.countryCode).toUpperCase() !== cleanCountry) {
        return false;
      }
      if (cleanState && String(c.state).toLowerCase() !== cleanState) return false;
      if (q && !String(c.name).toLowerCase().includes(q)) return false;
      return true;
    });
    return { state: state || null, country: cleanCountry || "IN", ...paginate(filtered, limit, offset) };
  }

  function getBatches() {
    return {
      total: MBBS_BATCHES.length,
      items: MBBS_BATCHES.map((year) => ({ year, label: `${year} Batch` })),
    };
  }

  async function addCountry({ code, name }) {
    const cleanName = String(name ?? "").trim();
    if (cleanName.length < 2 || cleanName.length > 100) {
      throw new HttpError(400, "Country name must be between 2 and 100 characters.");
    }
    const cleanCode = String(code ?? cleanName.slice(0, 2)).trim().toUpperCase();
    if (!/^[A-Z0-9]{2,6}$/.test(cleanCode)) {
      throw new HttpError(400, "Country code must be 2 to 6 alphanumeric characters.");
    }
    if (!writeDatabase?.transact) {
      throw new HttpError(500, "Database write is not configured.");
    }
    return await writeDatabase.transact((latest) => {
      ensureReferenceDataSeeded(latest);
      if (latest.referenceCountries.length >= 500) {
        throw new HttpError(429, "Country catalog limit reached.");
      }
      const existing = latest.referenceCountries.find(
        (c) => c.name.toLowerCase() === cleanName.toLowerCase() || c.code.toUpperCase() === cleanCode,
      );
      if (existing) return { created: false, country: existing };
      const entry = { code: cleanCode, name: cleanName };
      latest.referenceCountries.push(entry);
      latest.referenceCountries.sort((a, b) => a.name.localeCompare(b.name, "en"));
      return { created: true, country: entry };
    });
  }

  async function addState({ countryCode = "IN", name }) {
    const cleanCountry = String(countryCode ?? "IN").trim().toUpperCase();
    const cleanName = String(name ?? "").trim();
    if (cleanName.length < 2 || cleanName.length > 100) {
      throw new HttpError(400, "State name must be between 2 and 100 characters.");
    }
    if (!/^[A-Z0-9]{2,6}$/.test(cleanCountry)) {
      throw new HttpError(400, "Valid countryCode is required.");
    }
    if (!writeDatabase?.transact) {
      throw new HttpError(500, "Database write is not configured.");
    }
    return await writeDatabase.transact((latest) => {
      ensureReferenceDataSeeded(latest);
      if (latest.referenceStates.length >= 5000) {
        throw new HttpError(429, "State catalog limit reached.");
      }
      const existing = latest.referenceStates.find(
        (s) => s.countryCode.toUpperCase() === cleanCountry && s.name.toLowerCase() === cleanName.toLowerCase(),
      );
      if (existing) return { created: false, state: existing };
      const entry = { name: cleanName, countryCode: cleanCountry };
      latest.referenceStates.push(entry);
      return { created: true, state: entry };
    });
  }

  async function addCity({ countryCode = "IN", state, name }) {
    const cleanCountry = String(countryCode ?? "IN").trim().toUpperCase();
    const cleanState = String(state ?? "").trim();
    const cleanName = String(name ?? "").trim();
    if (cleanState.length < 2 || cleanState.length > 100) {
      throw new HttpError(400, "state must be between 2 and 100 characters.");
    }
    if (cleanName.length < 2 || cleanName.length > 100) {
      throw new HttpError(400, "City name must be between 2 and 100 characters.");
    }
    if (!/^[A-Z0-9]{2,6}$/.test(cleanCountry)) {
      throw new HttpError(400, "Valid countryCode is required.");
    }
    if (!writeDatabase?.transact) {
      throw new HttpError(500, "Database write is not configured.");
    }
    return await writeDatabase.transact((latest) => {
      ensureReferenceDataSeeded(latest);
      if (latest.referenceCities.length >= 15000) {
        throw new HttpError(429, "City catalog limit reached.");
      }
      const existing = latest.referenceCities.find(
        (c) =>
          c.countryCode.toUpperCase() === cleanCountry
          && c.state.toLowerCase() === cleanState.toLowerCase()
          && c.name.toLowerCase() === cleanName.toLowerCase(),
      );
      if (existing) return { created: false, city: existing };
      const entry = { name: cleanName, state: cleanState, countryCode: cleanCountry };
      latest.referenceCities.push(entry);
      return { created: true, city: entry };
    });
  }

  return {
    getCountries,
    getStates,
    getCities,
    getBatches,
    addCountry,
    addState,
    addCity,
  };
}
