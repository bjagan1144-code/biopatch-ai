// Mock biomedical simulation engine — Higuchi-inspired release kinetics
// Returns realistic curves based on inputs. Pure functions, no backend needed.

export type SimInputs = {
  drug: string;
  polymer: string;
  polymerConcentration: number; // %
  thickness: number; // mm
  temperature: number; // °C
  pH: number;
  humidity: number; // %
  age: number;
  weight: number; // kg
  metabolism: "low" | "normal" | "high";
  duration: number; // hours
};

export type SimPoint = {
  t: number;
  release: number;       // cumulative %
  rate: number;          // %/h
  degradation: number;   // %
  diffusion: number;     // normalized
};

export type SimResult = {
  curve: SimPoint[];
  cumulative: number;
  peakRate: number;
  halfLife: number;
  overdoseRisk: "low" | "moderate" | "high";
  confidence: number;    // 0-1
  recommendation: string;
  sustainabilityScore: number; // 0-100
  biodegradeDays: number;
};

const polymerFactors: Record<string, { k: number; degrade: number; eco: number }> = {
  Chitosan:  { k: 0.85, degrade: 1.1, eco: 92 },
  Alginate:  { k: 0.95, degrade: 1.3, eco: 95 },
  PLGA:      { k: 0.6,  degrade: 0.5, eco: 70 },
  PLA:       { k: 0.55, degrade: 0.4, eco: 75 },
  Gelatin:   { k: 1.05, degrade: 1.4, eco: 90 },
  Cellulose: { k: 0.75, degrade: 0.9, eco: 96 },
};

const metabolismFactor = { low: 0.85, normal: 1, high: 1.2 };

export function simulate(inp: SimInputs): SimResult {
  const pf = polymerFactors[inp.polymer] ?? polymerFactors.Chitosan;
  const phFactor = 1 - Math.abs(inp.pH - 7.4) * 0.04;
  const tempFactor = 1 + (inp.temperature - 32) * 0.012;
  const thickFactor = 1 / (0.6 + inp.thickness * 0.7);
  const concFactor = 0.7 + (inp.polymerConcentration / 100) * 0.6;
  const meta = metabolismFactor[inp.metabolism];
  // Patient pharmacokinetic factors — heavier patients absorb slower per unit area; older patients metabolise slower
  const weightFactor = Math.pow(70 / Math.max(3, inp.weight), 0.35);
  const ageFactor = 1 - Math.min(0.25, Math.max(0, (inp.age - 30) * 0.004));
  const humidityFactor = 0.9 + (inp.humidity / 100) * 0.2;

  // Higuchi-like: M_t/M_inf = k * sqrt(t), capped at 100
  const k = pf.k * phFactor * tempFactor * thickFactor * concFactor * meta * weightFactor * ageFactor * humidityFactor;

  const points: SimPoint[] = [];
  const steps = 60;
  for (let i = 0; i <= steps; i++) {
    const t = (i / steps) * inp.duration;
    const release = Math.min(100, k * 18 * Math.sqrt(t));
    const rate = i === 0 ? 0 : release - points[i - 1].release;
    const degradation = Math.min(100, pf.degrade * Math.pow(t / inp.duration, 1.4) * 100);
    const diffusion = Math.min(1, 0.2 + (release / 100) * 0.8);
    points.push({ t: +t.toFixed(2), release: +release.toFixed(2), rate: +rate.toFixed(3), degradation: +degradation.toFixed(2), diffusion: +diffusion.toFixed(3) });
  }

  const cumulative = points[points.length - 1].release;
  const peakRate = Math.max(...points.map(p => p.rate));
  const half = points.find(p => p.release >= cumulative / 2)?.t ?? inp.duration / 2;

  const dosePer = cumulative / inp.weight;
  const overdoseRisk: SimResult["overdoseRisk"] =
    dosePer > 1.4 ? "high" : dosePer > 0.9 ? "moderate" : "low";

  const confidence = Math.max(0.62, Math.min(0.98,
    0.92 - Math.abs(inp.pH - 7.4) * 0.03 - Math.abs(inp.temperature - 32) * 0.005
  ));

  const sustainabilityScore = Math.round(
    pf.eco * 0.7 + (inp.polymerConcentration / 100) * 20 + (inp.humidity / 100) * 10
  );
  const biodegradeDays = Math.round(60 / pf.degrade + (100 - inp.polymerConcentration) * 0.3);

  const recommendation = buildRecommendation(inp, cumulative, overdoseRisk);

  return { curve: points, cumulative, peakRate, halfLife: +half.toFixed(2), overdoseRisk, confidence, recommendation, sustainabilityScore, biodegradeDays };
}

function buildRecommendation(inp: SimInputs, cum: number, risk: SimResult["overdoseRisk"]) {
  if (risk === "high") return `Reduce ${inp.polymer} concentration by ~15% or increase patch thickness to slow ${inp.drug} release. Consider PLGA blend for sustained kinetics.`;
  if (cum < 60) return `Release is conservative. A ${inp.polymer}/Gelatin blend at higher concentration could improve bioavailability for a ${inp.weight}kg patient.`;
  return `Profile is well-balanced for ${inp.drug}. Maintain current ${inp.polymer} composition; monitor at the ${(cum/2).toFixed(0)}% release mark.`;
}

export const SAMPLE_DATASET = [
  { drug: "Insulin", polymer: "Chitosan", accuracy: 0.94 },
  { drug: "Ibuprofen", polymer: "PLGA", accuracy: 0.91 },
  { drug: "Lidocaine", polymer: "Alginate", accuracy: 0.89 },
  { drug: "Nicotine", polymer: "PLA", accuracy: 0.93 },
  { drug: "Diclofenac", polymer: "Cellulose", accuracy: 0.9 },
];

export const FEATURE_IMPORTANCE = [
  { feature: "Polymer Concentration", importance: 0.27 },
  { feature: "Patch Thickness", importance: 0.22 },
  { feature: "Temperature", importance: 0.16 },
  { feature: "pH", importance: 0.13 },
  { feature: "Patient Weight", importance: 0.1 },
  { feature: "Metabolism", importance: 0.07 },
  { feature: "Humidity", importance: 0.05 },
];
