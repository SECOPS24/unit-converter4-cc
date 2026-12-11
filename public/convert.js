// Each unit converts to its category's base unit as: base = value * factor + offset.
const CATEGORIES = {
  Length: {
    from: 'm', to: 'ft',
    units: {
      mm: ['Millimeters', 0.001], cm: ['Centimeters', 0.01], m: ['Meters', 1], km: ['Kilometers', 1000],
      in: ['Inches', 0.0254], ft: ['Feet', 0.3048], yd: ['Yards', 0.9144], mi: ['Miles', 1609.344],
    },
  },
  Weight: {
    from: 'kg', to: 'lb',
    units: {
      mg: ['Milligrams', 0.000001], g: ['Grams', 0.001], kg: ['Kilograms', 1], t: ['Metric tons', 1000],
      oz: ['Ounces', 0.028349523125], lb: ['Pounds', 0.45359237], st: ['Stone', 6.35029318],
      ton: ['US tons', 907.18474],
    },
  },
  Temperature: {
    from: 'C', to: 'F', min: 0, // base is kelvin, so nothing lies below 0
    units: {
      C: ['Celsius', 1, 273.15], F: ['Fahrenheit', 5 / 9, 459.67 * 5 / 9], K: ['Kelvin', 1],
    },
  },
  Volume: {
    from: 'l', to: 'gal',
    units: {
      ml: ['Milliliters', 0.001], l: ['Liters', 1], m3: ['Cubic meters', 1000],
      tsp: ['Teaspoons (US)', 0.00492892159375], tbsp: ['Tablespoons (US)', 0.01478676478125],
      floz: ['Fluid ounces (US)', 0.0295735295625], cup: ['Cups (US)', 0.2365882365],
      pt: ['Pints (US)', 0.473176473], qt: ['Quarts (US)', 0.946352946], gal: ['Gallons (US)', 3.785411784],
    },
  },
};

// Returns a number rounded to 10 significant digits, or null if below absolute zero.
function convert(category, value, from, to) {
  const { units, min } = CATEGORIES[category];
  const [, fromFactor, fromOffset = 0] = units[from];
  const [, toFactor, toOffset = 0] = units[to];
  const base = value * fromFactor + fromOffset;
  if (min !== undefined && base < min - 1e-9) return null;
  if (from === to) return value;
  const result = (base - toOffset) / toFactor;
  // Offset subtraction leaves float noise near zero (32 F must give exactly 0 C).
  const clean = min !== undefined ? Number(result.toFixed(9)) : result;
  return Number(clean.toPrecision(10)) + 0;
}

if (typeof module !== 'undefined') module.exports = { CATEGORIES, convert };
