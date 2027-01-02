import { countries } from "../../../src/data/countries.js";

const INDIA_STATES_CITIES = {
  "Andhra Pradesh": ["Visakhapatnam", "Vijayawada", "Guntur", "Tirupati", "Kurnool"],
  "Arunachal Pradesh": ["Itanagar", "Naharlagun", "Pasighat"],
  "Assam": ["Guwahati", "Silchar", "Dibrugarh", "Jorhat"],
  "Bihar": ["Patna", "Gaya", "Muzaffarpur", "Bhagalpur", "Darbhanga"],
  "Chandigarh": ["Chandigarh"],
  "Chhattisgarh": ["Raipur", "Bhilai", "Bilaspur"],
  "Delhi": ["New Delhi", "Delhi"],
  "Goa": ["Panaji", "Margao", "Vasco da Gama"],
  "Gujarat": ["Ahmedabad", "Surat", "Vadodara", "Rajkot", "Bhavnagar", "Jamnagar"],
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
};

const MBBS_BATCHES = [2026, 2025, 2024, 2023, 2022, 2021, 2020, 2019];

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
 * Mobile App API: Country, State, City & MBBS Batch reference endpoints.
 */
export function createMobileReferenceService() {
  function getCountries({ search = "", limit = 300, offset = 0 } = {}) {
    const q = String(search ?? "").trim().toLowerCase();
    const filtered = countries.filter(
      (c) => !q || c.name.toLowerCase().includes(q) || c.code.toLowerCase().includes(q),
    );
    return paginate(filtered, limit, offset);
  }

  function getStates({ country = "IN", search = "", limit = 100, offset = 0 } = {}) {
    const cleanCountry = String(country ?? "IN").trim().toUpperCase();
    const q = String(search ?? "").trim().toLowerCase();

    const list = (cleanCountry === "IN" || cleanCountry === "INDIA" || cleanCountry === "")
      ? Object.keys(INDIA_STATES_CITIES).map((name) => ({
          name,
          countryCode: "IN",
        }))
      : [];

    const filtered = list.filter((s) => !q || s.name.toLowerCase().includes(q));
    return { country: cleanCountry || "IN", ...paginate(filtered, limit, offset) };
  }

  function getCities({ state = "", country = "IN", search = "", limit = 100, offset = 0 } = {}) {
    const cleanState = String(state ?? "").trim().toLowerCase();
    const cleanCountry = String(country ?? "IN").trim().toUpperCase();
    const q = String(search ?? "").trim().toLowerCase();

    let rows = [];
    if (cleanCountry === "IN" || cleanCountry === "INDIA" || cleanCountry === "") {
      for (const [stateName, cities] of Object.entries(INDIA_STATES_CITIES)) {
        if (cleanState && stateName.toLowerCase() !== cleanState) continue;
        for (const city of cities) {
          rows.push({ name: city, state: stateName, countryCode: "IN" });
        }
      }
    }

    const filtered = rows.filter((c) => !q || c.name.toLowerCase().includes(q));
    return { state: state || null, country: cleanCountry || "IN", ...paginate(filtered, limit, offset) };
  }

  function getBatches() {
    return {
      total: MBBS_BATCHES.length,
      items: MBBS_BATCHES.map((year) => ({ year, label: `${year} Batch` })),
    };
  }

  return {
    getCountries,
    getStates,
    getCities,
    getBatches,
  };
}
