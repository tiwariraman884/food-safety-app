import { useEffect, useMemo, useRef, useState } from 'react';
import { AlertTriangle, Camera, CheckCircle, History, Info, Loader2, Scan, Search, ShieldAlert, Upload, X } from 'lucide-react';
import { Pie, PieChart, ResponsiveContainer, Tooltip } from 'recharts';
import { sendImageMessage } from '@/services/aiChatApi';
import { Alert, AlertDescription } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Progress } from '@/components/ui/progress';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { Textarea } from '@/components/ui/textarea';

type Decision = 'good' | 'moderate' | 'avoid';
type FitnessGoal = 'Weight Loss' | 'Muscle Gain' | 'Maintenance';
type Gender = 'Male' | 'Female' | 'Other';

interface ProductData {
  barcode: string;
  name: string;
  brand: string;
  category: string;
  ingredientsText: string;
  allergens: string[];
  preservatives: string[];
  artificialColors: string[];
  palmOil: boolean;
  isVegan: boolean;
  isVegetarian: boolean;
  nutrition: {
    calories: number;
    totalFat: number;
    saturatedFat: number;
    transFat: number;
    cholesterol: number;
    sodium: number;
    carbohydrates: number;
    sugar: number;
    addedSugar: number;
    protein: number;
    fiber: number;
  };
}

interface UserProfile {
  age: number;
  weight: number;
  height: number;
  gender: Gender;
  bmi: number;
  fitnessGoal: FitnessGoal;
  medicalConditions: string[];
  allergies: string[];
  dietaryPreferences: string[];
}

interface Analysis {
  decision: Decision;
  healthScore: number;
  nutritionQualityScore: number;
  riskScore: number;
  sugarImpactScore: number;
  sodiumRiskScore: number;
  additiveRiskScore: number;
  explanation: string[];
  suggestions: string[];
}

interface HistoryItem {
  id: string;
  ts: string;
  source: 'barcode' | 'qr' | 'manual' | 'ocr';
  product: ProductData;
  analysis: Analysis;
}

interface BarcodeDetectorLike {
  detect(source: CanvasImageSource): Promise<Array<{ rawValue?: string }>>;
}
interface BarcodeDetectorCtor {
  new (options?: { formats?: string[] }): BarcodeDetectorLike;
}
declare global {
  interface Window {
    BarcodeDetector?: BarcodeDetectorCtor;
  }
}

const PROFILE_KEY = 'food_scanner_profile_v1';
const HISTORY_KEY = 'food_scanner_history_v1';
const QUESTIONNAIRE_KEY = 'food_health_questionnaire_v1';

const conditions = ['Diabetes', 'High Blood Pressure', 'Heart Disease', 'High Cholesterol', 'PCOS', 'Thyroid'];
const allergies = ['Gluten', 'Lactose', 'Nuts', 'Soy'];
const diets = ['Vegetarian', 'Vegan', 'Keto', 'Jain', 'High Protein'];

const clamp = (v: number, min = 0, max = 100) => Math.min(max, Math.max(min, v));
const bmi = (w: number, h: number) => (w > 0 && h > 0 ? Number((w / ((h / 100) ** 2)).toFixed(1)) : 0);

const defaultProfile = (): UserProfile => ({
  age: 30,
  weight: 70,
  height: 170,
  gender: 'Other',
  bmi: bmi(70, 170),
  fitnessGoal: 'Maintenance',
  medicalConditions: [],
  allergies: [],
  dietaryPreferences: [],
});

const parseBarcode = (raw: string) => raw.match(/(\d{8,14})/)?.[1] || raw;

const inferAddedSugar = (ing: string, sugar: number) =>
  /sugar|syrup|fructose|dextrose|maltose|honey/i.test(ing) ? Number((sugar * 0.75).toFixed(1)) : 0;

const detectPreservatives = (ing: string) => Array.from(new Set((ing.match(/\b(e\d{3}[a-z]?)\b|sodium benzoate|potassium sorbate|nitrite|nitrate|bht|bha/gi) || []).map((v) => v.toUpperCase())));
const detectColors = (ing: string) => Array.from(new Set((ing.match(/tartrazine|sunset yellow|allura red|carmoisine|brilliant blue|color\s*\(?\d+\)?/gi) || []).map((v) => v.toLowerCase())));

async function fetchByBarcode(code: string): Promise<ProductData | null> {
  const res = await fetch(`https://world.openfoodfacts.org/api/v2/product/${encodeURIComponent(code)}.json`);
  if (!res.ok) throw new Error('Failed to fetch product details.');
  const j = (await res.json()) as any;
  if (j.status !== 1 || !j.product) return null;
  const p = j.product;
  const n = p.nutriments || {};
  const ing = p.ingredients_text_en || p.ingredients_text || 'Not available';
  const sugar = Number(n.sugars_100g || 0);
  const tags: string[] = p.ingredients_analysis_tags || [];
  const norm = (arr?: string[]) => (arr || []).map((x) => x.replace(/^en:/, '').replace(/_/g, ' '));
  return {
    barcode: p.code || code,
    name: p.product_name || 'Unknown Product',
    brand: p.brands || 'Unknown Brand',
    category: (p.categories || 'Packaged Food').split(',')[0].trim(),
    ingredientsText: ing,
    allergens: norm(p.allergens_tags),
    preservatives: detectPreservatives(ing),
    artificialColors: detectColors(ing),
    palmOil: tags.includes('en:palm-oil') || tags.includes('en:may-contain-palm-oil'),
    isVegan: !tags.includes('en:non-vegan'),
    isVegetarian: !tags.includes('en:non-vegetarian'),
    nutrition: {
      calories: Number(n['energy-kcal_100g'] || 0),
      totalFat: Number(n.fat_100g || 0),
      saturatedFat: Number(n['saturated-fat_100g'] || 0),
      transFat: Number(n['trans-fat_100g'] || 0),
      cholesterol: Number(n.cholesterol_100g || 0),
      sodium: Number(n.sodium_100g || 0) * 1000,
      carbohydrates: Number(n.carbohydrates_100g || 0),
      sugar,
      addedSugar: inferAddedSugar(ing, sugar),
      protein: Number(n.proteins_100g || 0),
      fiber: Number(n.fiber_100g || 0),
    },
  };
}

async function searchByName(query: string): Promise<ProductData | null> {
  const res = await fetch(`https://world.openfoodfacts.org/cgi/search.pl?search_terms=${encodeURIComponent(query)}&search_simple=1&action=process&json=1&page_size=1`);
  if (!res.ok) throw new Error('Unable to search products.');
  const j = (await res.json()) as any;
  const code = j.products?.[0]?.code;
  return code ? fetchByBarcode(code) : null;
}

function analyze(product: ProductData, profile: UserProfile): Analysis {
  let risk = 0;
  let quality = 60;
  const explanation: string[] = [];
  const suggestions: string[] = [];
  const med = profile.medicalConditions.map((x) => x.toLowerCase());
  const pref = profile.dietaryPreferences.map((x) => x.toLowerCase());
  const allTxt = `${product.allergens.join(' ')} ${product.ingredientsText}`.toLowerCase();

  const allergyHits = profile.allergies.filter((a) => {
    if (a === 'Gluten') return /gluten|wheat/.test(allTxt);
    if (a === 'Lactose') return /milk|dairy|lactose/.test(allTxt);
    if (a === 'Nuts') return /nut|peanut/.test(allTxt);
    return allTxt.includes(a.toLowerCase());
  });

  if (allergyHits.length) {
    risk += 65;
    explanation.push(`Contains allergens matching your profile: ${allergyHits.join(', ')}.`);
  }
  if (med.includes('diabetes') && product.nutrition.sugar > 10) {
    risk += 35;
    explanation.push(`High sugar (${product.nutrition.sugar}g per 100g) is not suitable for diabetes.`);
  }
  if (med.includes('high blood pressure') && product.nutrition.sodium > 400) {
    risk += 35;
    explanation.push(`High sodium (${Math.round(product.nutrition.sodium)}mg per 100g) is risky for blood pressure.`);
  }
  if ((med.includes('heart disease') || med.includes('high cholesterol')) && (product.nutrition.saturatedFat > 5 || product.nutrition.transFat > 0.5)) {
    risk += 30;
    explanation.push('Saturated/trans fat is high for heart-sensitive profiles.');
  }
  if (profile.fitnessGoal === 'Weight Loss' && product.nutrition.calories > 300) {
    risk += 15;
    explanation.push(`Calorie density (${product.nutrition.calories} kcal/100g) is high for weight loss.`);
  }
  if (pref.includes('vegan') && !product.isVegan) {
    risk += 30;
    explanation.push('Not compatible with vegan preference.');
  }
  if (pref.includes('vegetarian') && !product.isVegetarian) {
    risk += 25;
    explanation.push('Not compatible with vegetarian preference.');
  }
  if (pref.includes('keto') && product.nutrition.carbohydrates > 15) {
    risk += 20;
    explanation.push(`Carbohydrates (${product.nutrition.carbohydrates}g/100g) are high for keto.`);
  }
  if (pref.includes('jain') && /onion|garlic/i.test(product.ingredientsText)) {
    risk += 20;
    explanation.push('Contains onion/garlic, not ideal for Jain dietary preference.');
  }

  const addPenalty = Math.min(20, product.preservatives.length * 4 + product.artificialColors.length * 3);
  risk += addPenalty;
  if (addPenalty > 0) explanation.push('Contains additives/artificial colors; limit frequent intake.');

  if (product.nutrition.fiber >= 5) quality += 8;
  if (product.nutrition.protein >= 10) quality += 8;
  if (product.nutrition.sugar > 12) quality -= 12;
  if (product.nutrition.sodium > 400) quality -= 10;

  risk = clamp(risk);
  quality = clamp(quality);
  const health = clamp(Math.round(0.6 * quality + 0.4 * (100 - risk)));
  const decision: Decision = allergyHits.length || risk >= 70 || health < 40 ? 'avoid' : risk >= 40 || health < 70 ? 'moderate' : 'good';

  if (!suggestions.length) {
    suggestions.push('Maintain portion control and check serving size.');
    if (decision !== 'good') suggestions.push('Prefer alternatives with lower sugar/sodium and fewer additives.');
  }

  return {
    decision,
    healthScore: health,
    nutritionQualityScore: quality,
    riskScore: risk,
    sugarImpactScore: clamp(Math.round(100 - product.nutrition.sugar * 6)),
    sodiumRiskScore: clamp(Math.round(100 - product.nutrition.sodium / 7)),
    additiveRiskScore: clamp(100 - (product.preservatives.length + product.artificialColors.length) * 12),
    explanation: explanation.length ? explanation : ['No major risk signals detected for your profile.'],
    suggestions,
  };
}
function decisionBadge(decision: Decision) {
  if (decision === 'good') return { text: 'GOOD TO EAT', className: 'bg-green-100 text-green-700 border-green-300' };
  if (decision === 'moderate') return { text: 'EAT IN MODERATION', className: 'bg-yellow-100 text-yellow-700 border-yellow-300' };
  return { text: 'NOT RECOMMENDED', className: 'bg-red-100 text-red-700 border-red-300' };
}

function weekly(history: HistoryItem[]) {
  const since = Date.now() - 7 * 24 * 60 * 60 * 1000;
  const items = history.filter((i) => new Date(i.ts).getTime() >= since);
  const n = items.length;
  if (!n) return { n: 0, good: 0, mod: 0, avoid: 0, avg: 0, sugar: 0, sodium: 0 };
  return {
    n,
    good: items.filter((i) => i.analysis.decision === 'good').length,
    mod: items.filter((i) => i.analysis.decision === 'moderate').length,
    avoid: items.filter((i) => i.analysis.decision === 'avoid').length,
    avg: Math.round(items.reduce((s, i) => s + i.analysis.healthScore, 0) / n),
    sugar: Number((items.reduce((s, i) => s + i.product.nutrition.sugar, 0) / n).toFixed(1)),
    sodium: Math.round(items.reduce((s, i) => s + i.product.nutrition.sodium, 0) / n),
  };
}

function questionnaireSeed(): Partial<UserProfile> {
  try {
    const raw = localStorage.getItem(QUESTIONNAIRE_KEY);
    if (!raw) return {};
    const q = JSON.parse(raw) as any;
    const c = new Set<string>();
    (q.conditions || []).forEach((v: string) => {
      if (/diabetes/i.test(v)) c.add('Diabetes');
      if (/hypertension/i.test(v)) c.add('High Blood Pressure');
      if (/heart/i.test(v)) c.add('Heart Disease');
      if (/cholesterol/i.test(v)) c.add('High Cholesterol');
      if (/pcos|pcod/i.test(v)) c.add('PCOS');
      if (/thyroid/i.test(v)) c.add('Thyroid');
    });
    const a = new Set<string>();
    (q.allergies || []).forEach((v: string) => {
      if (/gluten|wheat/i.test(v)) a.add('Gluten');
      if (/dairy|milk/i.test(v)) a.add('Lactose');
      if (/nut|peanut/i.test(v)) a.add('Nuts');
      if (/soy/i.test(v)) a.add('Soy');
    });
    const d = new Set<string>();
    (q['diet-type'] || []).forEach((v: string) => {
      if (diets.includes(v)) d.add(v);
      if (/high protein|muscle/i.test(v)) d.add('High Protein');
    });
    const goal: FitnessGoal = (q['dietary-goals'] || []).includes('Weight loss')
      ? 'Weight Loss'
      : (q['dietary-goals'] || []).includes('Muscle building')
      ? 'Muscle Gain'
      : 'Maintenance';
    const g: Gender = q.gender === 'Male' || q.gender === 'Female' ? q.gender : 'Other';
    return {
      age: Number(q.age || 0) || undefined,
      weight: Number(q.weight || 0) || undefined,
      height: Number(q.height || 0) || undefined,
      gender: g,
      fitnessGoal: goal,
      medicalConditions: [...c],
      allergies: [...a],
      dietaryPreferences: [...d],
    };
  } catch {
    return {};
  }
}

export default function FoodScanner() {
  const [profile, setProfile] = useState<UserProfile>(() => {
    const stored = localStorage.getItem(PROFILE_KEY);
    if (stored) {
      try {
        const p = JSON.parse(stored) as UserProfile;
        return { ...p, bmi: bmi(p.weight, p.height) };
      } catch {
        // fall through
      }
    }
    const seeded = { ...defaultProfile(), ...questionnaireSeed() } as UserProfile;
    seeded.bmi = bmi(seeded.weight, seeded.height);
    return seeded;
  });
  const [product, setProduct] = useState<ProductData | null>(null);
  const [analysisResult, setAnalysisResult] = useState<Analysis | null>(null);
  const [history, setHistory] = useState<HistoryItem[]>(() => {
    try {
      return JSON.parse(localStorage.getItem(HISTORY_KEY) || '[]') as HistoryItem[];
    } catch {
      return [];
    }
  });

  const [scanCode, setScanCode] = useState('');
  const [manualName, setManualName] = useState('');
  const [manualIngredients, setManualIngredients] = useState('');
  const [ocrFile, setOcrFile] = useState<File | null>(null);
  const [compareA, setCompareA] = useState('');
  const [compareB, setCompareB] = useState('');
  const [prodA, setProdA] = useState<ProductData | null>(null);
  const [prodB, setProdB] = useState<ProductData | null>(null);

  const [loading, setLoading] = useState(false);
  const [err, setErr] = useState('');
  const [isScanning, setIsScanning] = useState(false);

  const videoRef = useRef<HTMLVideoElement>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const rafRef = useRef<number | null>(null);

  useEffect(() => localStorage.setItem(PROFILE_KEY, JSON.stringify(profile)), [profile]);
  useEffect(() => localStorage.setItem(HISTORY_KEY, JSON.stringify(history)), [history]);
  useEffect(() => () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
  }, []);

  const rep = useMemo(() => weekly(history), [history]);
  const macro = useMemo(() => !product ? [] : [
    { name: 'Protein', value: product.nutrition.protein, fill: '#16a34a' },
    { name: 'Carbs', value: product.nutrition.carbohydrates, fill: '#0ea5e9' },
    { name: 'Fat', value: product.nutrition.totalFat, fill: '#f59e0b' },
  ].filter((x) => x.value > 0), [product]);

  const updateProfile = <K extends keyof UserProfile>(k: K, v: UserProfile[K]) => {
    setProfile((p) => {
      const n = { ...p, [k]: v };
      if (k === 'weight' || k === 'height') n.bmi = bmi(n.weight, n.height);
      return n;
    });
  };

  const toggle = (k: 'medicalConditions' | 'allergies' | 'dietaryPreferences', v: string) =>
    setProfile((p) => ({ ...p, [k]: p[k].includes(v) ? p[k].filter((x) => x !== v) : [...p[k], v] }));

  const persist = (p: ProductData, a: Analysis, source: HistoryItem['source']) =>
    setHistory((h) => [{ id: `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`, ts: new Date().toISOString(), source, product: p, analysis: a }, ...h].slice(0, 60));

  const setFinal = (p: ProductData, source: HistoryItem['source']) => {
    const a = analyze(p, profile);
    setProduct(p);
    setAnalysisResult(a);
    persist(p, a, source);
  };

  const lookupBarcode = async (codeRaw: string, source: HistoryItem['source'] = 'barcode') => {
    const code = parseBarcode(codeRaw.trim());
    if (!code) return setErr('Please provide a valid barcode/QR payload.');
    setLoading(true); setErr('');
    try {
      const p = await fetchByBarcode(code);
      if (!p) throw new Error('Product not found.');
      setFinal(p, source);
    } catch (e) { setErr(e instanceof Error ? e.message : 'Failed to fetch product.'); }
    finally { setLoading(false); }
  };

  const lookupName = async (name: string) => {
    if (!name.trim()) return setErr('Enter a product name to search.');
    setLoading(true); setErr('');
    try {
      const p = await searchByName(name.trim());
      if (!p) throw new Error('No product found for this search term.');
      setFinal(p, 'manual');
    } catch (e) { setErr(e instanceof Error ? e.message : 'Search failed.'); }
    finally { setLoading(false); }
  };

  const manualAnalyze = () => {
    if (!manualName.trim() && !manualIngredients.trim()) return setErr('Enter a product name or ingredient list.');
    const p: ProductData = {
      barcode: `MANUAL-${Date.now()}`,
      name: manualName || 'Manual Product',
      brand: 'User Input',
      category: 'Manual Entry',
      ingredientsText: manualIngredients || 'Not available',
      allergens: [],
      preservatives: detectPreservatives(manualIngredients),
      artificialColors: detectColors(manualIngredients),
      palmOil: /palm oil/i.test(manualIngredients),
      isVegan: !/milk|egg|honey|gelatin/i.test(manualIngredients),
      isVegetarian: !/fish|chicken|beef|pork|meat/i.test(manualIngredients),
      nutrition: { calories: 0, totalFat: 0, saturatedFat: 0, transFat: 0, cholesterol: 0, sodium: 0, carbohydrates: 0, sugar: inferAddedSugar(manualIngredients, 10), addedSugar: inferAddedSugar(manualIngredients, 10), protein: 0, fiber: 0 },
    };
    setFinal(p, 'manual');
  };

  const ocrAnalyze = async () => {
    if (!ocrFile) return setErr('Upload a label image first.');
    setLoading(true); setErr('');
    try {
      const prompt = 'Extract product name, ingredientsText and nutrition values (calories,totalFat,saturatedFat,transFat,cholesterol,sodium,carbohydrates,sugar,protein,fiber). Return strict JSON only.';
      const txt = await sendImageMessage(ocrFile, prompt, []);
      const block = txt.match(/\{[\s\S]*\}/)?.[0];
      if (!block) throw new Error('OCR result was not structured JSON.');
      const parsed = JSON.parse(block) as any;
      const ing = String(parsed.ingredientsText || 'Not available');
      const n = parsed.nutrition || {};
      const p: ProductData = {
        barcode: `OCR-${Date.now()}`,
        name: parsed.name || 'Label Scanned Product',
        brand: 'Label Scan',
        category: 'Label Scanned',
        ingredientsText: ing,
        allergens: [],
        preservatives: detectPreservatives(ing),
        artificialColors: detectColors(ing),
        palmOil: /palm oil/i.test(ing),
        isVegan: !/milk|egg|honey|gelatin/i.test(ing),
        isVegetarian: !/fish|chicken|beef|pork|meat/i.test(ing),
        nutrition: {
          calories: Number(n.calories || 0), totalFat: Number(n.totalFat || 0), saturatedFat: Number(n.saturatedFat || 0), transFat: Number(n.transFat || 0), cholesterol: Number(n.cholesterol || 0), sodium: Number(n.sodium || 0), carbohydrates: Number(n.carbohydrates || 0), sugar: Number(n.sugar || 0), addedSugar: Number(n.addedSugar || inferAddedSugar(ing, Number(n.sugar || 0))), protein: Number(n.protein || 0), fiber: Number(n.fiber || 0),
        },
      };
      setFinal(p, 'ocr');
    } catch (e) { setErr(e instanceof Error ? e.message : 'OCR scan failed.'); }
    finally { setLoading(false); }
  };

  const startCamera = async () => {
    setErr('');
    if (!navigator.mediaDevices?.getUserMedia) return setErr('Camera is not supported on this browser/device.');
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment', width: { ideal: 1280 }, height: { ideal: 720 } } });
      streamRef.current = stream;
      if (videoRef.current) {
        videoRef.current.srcObject = stream;
        await videoRef.current.play();
      }
      setIsScanning(true);

      const Detector = window.BarcodeDetector;
      if (!Detector) return setErr('Barcode scanning is not supported in this browser. Use manual mode.');
      const detector = new Detector({ formats: ['qr_code', 'ean_13', 'ean_8', 'upc_a', 'upc_e', 'code_128'] });
      const loop = async () => {
        if (!videoRef.current || !isScanning) return;
        try {
          const d = await detector.detect(videoRef.current);
          const raw = d[0]?.rawValue;
          if (raw) {
            const source: HistoryItem['source'] = raw.startsWith('http') ? 'qr' : 'barcode';
            stopCamera();
            void lookupBarcode(raw, source);
            return;
          }
        } catch {
          // ignore transient detection failures
        }
        rafRef.current = requestAnimationFrame(loop);
      };
      rafRef.current = requestAnimationFrame(loop);
    } catch {
      setErr('Unable to access camera. Please allow permission and try again.');
    }
  };

  const stopCamera = () => {
    if (rafRef.current) cancelAnimationFrame(rafRef.current);
    if (streamRef.current) streamRef.current.getTracks().forEach((t) => t.stop());
    rafRef.current = null;
    streamRef.current = null;
    setIsScanning(false);
  };

  const loadCompare = async (q: string, side: 'a' | 'b') => {
    if (!q.trim()) return;
    try {
      const p = await searchByName(q.trim());
      if (!p) return;
      if (side === 'a') setProdA(p); else setProdB(p);
    } catch {
      // ignore compare lookup failures
    }
  };

  const b = analysisResult ? decisionBadge(analysisResult.decision) : null;

  return (
    <Card className="border-2 border-primary/20 overflow-hidden">
      <CardHeader className="bg-gradient-to-r from-green-100 via-white to-emerald-50">
        <div className="flex items-center gap-3">
          <div className="rounded-full bg-green-600 p-3"><Camera className="h-6 w-6 text-white" /></div>
          <div>
            <CardTitle className="text-2xl">AI Food Scanner</CardTitle>
            <CardDescription>QR/Barcode scan, OCR label analysis, manual search, and personalized safety decisions.</CardDescription>
          </div>
        </div>
      </CardHeader>
      <CardContent className="space-y-6 p-6">
        {err && <Alert className="border-red-300 bg-red-50"><AlertTriangle className="h-4 w-4 text-red-600" /><AlertDescription className="text-red-700">{err}</AlertDescription></Alert>}

        <Card className="border-green-200">
          <CardHeader><CardTitle className="text-lg">User Health Profile</CardTitle><CardDescription>Used by the AI rule engine for Good / Moderate / Avoid decisions.</CardDescription></CardHeader>
          <CardContent className="space-y-4">
            <div className="grid gap-3 md:grid-cols-4">
              <div><Label>Age</Label><Input type="number" value={profile.age} onChange={(e) => updateProfile('age', Number(e.target.value || 0))} /></div>
              <div><Label>Weight (kg)</Label><Input type="number" value={profile.weight} onChange={(e) => updateProfile('weight', Number(e.target.value || 0))} /></div>
              <div><Label>Height (cm)</Label><Input type="number" value={profile.height} onChange={(e) => updateProfile('height', Number(e.target.value || 0))} /></div>
              <div><Label>BMI</Label><Input value={profile.bmi} disabled /></div>
            </div>
            <div className="grid gap-3 md:grid-cols-2">
              <div>
                <Label>Gender</Label>
                <div className="mt-2 flex flex-wrap gap-2">{(['Male', 'Female', 'Other'] as Gender[]).map((x) => <Button key={x} type="button" variant={profile.gender === x ? 'default' : 'outline'} onClick={() => updateProfile('gender', x)}>{x}</Button>)}</div>
              </div>
              <div>
                <Label>Fitness Goal</Label>
                <div className="mt-2 flex flex-wrap gap-2">{(['Weight Loss', 'Muscle Gain', 'Maintenance'] as FitnessGoal[]).map((x) => <Button key={x} type="button" variant={profile.fitnessGoal === x ? 'default' : 'outline'} onClick={() => updateProfile('fitnessGoal', x)}>{x}</Button>)}</div>
              </div>
            </div>
            <div className="grid gap-4 md:grid-cols-3">
              <div><Label>Medical Conditions</Label><div className="mt-2 flex flex-wrap gap-2">{conditions.map((x) => <Badge key={x} className={`cursor-pointer border ${profile.medicalConditions.includes(x) ? 'bg-green-600 text-white border-green-700' : 'bg-white text-slate-700 border-slate-300'}`} onClick={() => toggle('medicalConditions', x)}>{x}</Badge>)}</div></div>
              <div><Label>Allergies</Label><div className="mt-2 flex flex-wrap gap-2">{allergies.map((x) => <Badge key={x} className={`cursor-pointer border ${profile.allergies.includes(x) ? 'bg-red-600 text-white border-red-700' : 'bg-white text-slate-700 border-slate-300'}`} onClick={() => toggle('allergies', x)}>{x}</Badge>)}</div></div>
              <div><Label>Dietary Preferences</Label><div className="mt-2 flex flex-wrap gap-2">{diets.map((x) => <Badge key={x} className={`cursor-pointer border ${profile.dietaryPreferences.includes(x) ? 'bg-blue-600 text-white border-blue-700' : 'bg-white text-slate-700 border-slate-300'}`} onClick={() => toggle('dietaryPreferences', x)}>{x}</Badge>)}</div></div>
            </div>
          </CardContent>
        </Card>

        <Tabs defaultValue="scan" className="w-full">
          <TabsList className="grid w-full grid-cols-5"><TabsTrigger value="scan">Scan</TabsTrigger><TabsTrigger value="manual">Manual</TabsTrigger><TabsTrigger value="ocr">OCR</TabsTrigger><TabsTrigger value="compare">Compare</TabsTrigger><TabsTrigger value="history">History</TabsTrigger></TabsList>

          <TabsContent value="scan" className="space-y-4">
            {!isScanning ? (
              <div className="space-y-3">
                <Button onClick={startCamera} className="bg-green-600 hover:bg-green-700 text-white"><Camera className="mr-2 h-4 w-4" />Start QR / Barcode Scanner</Button>
                <div className="grid gap-3 md:grid-cols-[1fr_auto]"><Input value={scanCode} onChange={(e) => setScanCode(e.target.value)} placeholder="Paste barcode / QR payload" /><Button variant="outline" onClick={() => lookupBarcode(scanCode, 'barcode')}><Scan className="mr-2 h-4 w-4" />Analyze Code</Button></div>
              </div>
            ) : (
              <div className="space-y-3"><div className="relative overflow-hidden rounded-lg border bg-black"><video ref={videoRef} className="h-auto max-h-96 w-full object-cover" playsInline muted autoPlay /><div className="pointer-events-none absolute inset-0 flex items-center justify-center"><div className="h-56 w-56 rounded-lg border-4 border-green-400 animate-pulse" /></div></div><Button variant="outline" onClick={stopCamera}><X className="mr-2 h-4 w-4" />Stop Scanner</Button></div>
            )}
          </TabsContent>

          <TabsContent value="manual" className="space-y-4">
            <div className="grid gap-3 md:grid-cols-[1fr_auto]"><Input value={manualName} onChange={(e) => setManualName(e.target.value)} placeholder="Search product by name" /><Button variant="outline" onClick={() => lookupName(manualName)}><Search className="mr-2 h-4 w-4" />Search Product</Button></div>
            <div className="space-y-2"><Label>Ingredient label text (fallback)</Label><Textarea rows={4} value={manualIngredients} onChange={(e) => setManualIngredients(e.target.value)} placeholder="Paste ingredient list" /></div>
            <Button onClick={manualAnalyze} className="bg-green-600 hover:bg-green-700 text-white">Analyze Manual Ingredients</Button>
          </TabsContent>

          <TabsContent value="ocr" className="space-y-4">
            <div className="space-y-2"><Label>Upload food label image</Label><Input type="file" accept="image/*" onChange={(e) => setOcrFile(e.target.files?.[0] || null)} /></div>
            <Button onClick={ocrAnalyze} className="bg-green-600 hover:bg-green-700 text-white"><Upload className="mr-2 h-4 w-4" />Run OCR + Analyze</Button>
            <p className="text-xs text-muted-foreground">OCR uses your AI image backend endpoint. If it fails, use Manual mode.</p>
          </TabsContent>

          <TabsContent value="compare" className="space-y-4">
            <div className="grid gap-4 md:grid-cols-2">
              <div className="space-y-2"><Label>Product A</Label><div className="flex gap-2"><Input value={compareA} onChange={(e) => setCompareA(e.target.value)} /><Button variant="outline" onClick={() => loadCompare(compareA, 'a')}>Load</Button></div></div>
              <div className="space-y-2"><Label>Product B</Label><div className="flex gap-2"><Input value={compareB} onChange={(e) => setCompareB(e.target.value)} /><Button variant="outline" onClick={() => loadCompare(compareB, 'b')}>Load</Button></div></div>
            </div>
            {prodA && prodB && <Card className="border-green-200"><CardHeader><CardTitle>Product Comparison</CardTitle><CardDescription>Lower sugar/sodium and higher protein usually wins.</CardDescription></CardHeader><CardContent className="grid gap-4 md:grid-cols-2">{[prodA, prodB].map((p) => <div key={p.barcode} className="rounded-lg border p-3"><p className="font-semibold">{p.name}</p><p className="text-sm text-muted-foreground">{p.brand}</p><div className="mt-3 text-sm space-y-1"><p>Calories: {p.nutrition.calories}</p><p>Sugar: {p.nutrition.sugar}g</p><p>Sodium: {Math.round(p.nutrition.sodium)}mg</p><p>Protein: {p.nutrition.protein}g</p></div></div>)}</CardContent></Card>}
          </TabsContent>

          <TabsContent value="history" className="space-y-4">
            <Card className="border-green-200"><CardHeader><CardTitle className="flex items-center gap-2"><History className="h-5 w-5" />Weekly Diet Impact Report</CardTitle></CardHeader><CardContent className="grid gap-4 md:grid-cols-3"><div className="rounded-lg border p-3"><p className="text-sm text-muted-foreground">Scans (7 days)</p><p className="text-2xl font-bold">{rep.n}</p></div><div className="rounded-lg border p-3"><p className="text-sm text-muted-foreground">Average Health Score</p><p className="text-2xl font-bold text-green-700">{rep.avg}</p></div><div className="rounded-lg border p-3"><p className="text-sm text-muted-foreground">Avg Sugar / Sodium</p><p className="text-lg font-semibold">{rep.sugar}g / {rep.sodium}mg</p></div></CardContent></Card>
            <div className="space-y-2">{history.length === 0 && <p className="text-sm text-muted-foreground">No scans yet.</p>}{history.slice(0, 8).map((h) => <div key={h.id} className="rounded-lg border p-3"><div className="flex flex-wrap items-center justify-between gap-2"><div><p className="font-medium">{h.product.name}</p><p className="text-xs text-muted-foreground">{new Date(h.ts).toLocaleString()} • {h.source.toUpperCase()}</p></div><Badge className={decisionBadge(h.analysis.decision).className}>{decisionBadge(h.analysis.decision).text}</Badge></div></div>)}</div>
          </TabsContent>
        </Tabs>

        {loading && <div className="flex items-center gap-2 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-green-700"><Loader2 className="h-4 w-4 animate-spin" /><span className="text-sm">Fetching nutrition and running analysis...</span></div>}

        {product && analysisResult && b && (
          <Card className="border-2 border-green-200">
            <CardHeader><div className="flex flex-wrap items-start justify-between gap-3"><div><CardTitle>{product.name}</CardTitle><CardDescription>{product.brand} • {product.category} • Barcode: {product.barcode}</CardDescription></div><Badge className={`border text-sm ${b.className}`}>{b.text}</Badge></div></CardHeader>
            <CardContent className="space-y-6">
              <div className="grid gap-4 md:grid-cols-3"><div className="rounded-lg border p-3"><p className="text-sm text-muted-foreground">Health Score</p><p className="text-3xl font-bold text-green-700">{analysisResult.healthScore}</p><Progress value={analysisResult.healthScore} className="mt-2" /></div><div className="rounded-lg border p-3"><p className="text-sm text-muted-foreground">Nutrition Quality</p><p className="text-3xl font-bold text-blue-700">{analysisResult.nutritionQualityScore}</p><Progress value={analysisResult.nutritionQualityScore} className="mt-2" /></div><div className="rounded-lg border p-3"><p className="text-sm text-muted-foreground">Risk Score</p><p className="text-3xl font-bold text-red-700">{analysisResult.riskScore}</p><Progress value={analysisResult.riskScore} className="mt-2" /></div></div>
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-lg border p-3"><p className="mb-3 font-semibold">Nutrition Breakdown (per 100g)</p><div className="grid grid-cols-2 gap-2 text-sm"><p>Calories: {product.nutrition.calories}</p><p>Total Fat: {product.nutrition.totalFat}g</p><p>Saturated Fat: {product.nutrition.saturatedFat}g</p><p>Trans Fat: {product.nutrition.transFat}g</p><p>Cholesterol: {product.nutrition.cholesterol}mg</p><p>Sodium: {Math.round(product.nutrition.sodium)}mg</p><p>Carbs: {product.nutrition.carbohydrates}g</p><p>Sugar: {product.nutrition.sugar}g</p><p>Added Sugar: {product.nutrition.addedSugar}g</p><p>Protein: {product.nutrition.protein}g</p><p>Fiber: {product.nutrition.fiber}g</p><p>Palm Oil: {product.palmOil ? 'Yes' : 'No'}</p></div></div>
                <div className="rounded-lg border p-3"><p className="mb-2 font-semibold">Macro Distribution</p>{macro.length > 0 ? <div className="h-48 w-full"><ResponsiveContainer width="100%" height="100%"><PieChart><Pie data={macro} dataKey="value" nameKey="name" outerRadius={70} label /><Tooltip /></PieChart></ResponsiveContainer></div> : <p className="text-sm text-muted-foreground">Not enough nutrition data for chart.</p>}</div>
              </div>
              <div className="grid gap-4 md:grid-cols-3"><div className="rounded-lg border p-3"><p className="text-sm text-muted-foreground">Sugar Impact Score</p><p className="text-2xl font-bold">{analysisResult.sugarImpactScore}</p></div><div className="rounded-lg border p-3"><p className="text-sm text-muted-foreground">Sodium Risk Score</p><p className="text-2xl font-bold">{analysisResult.sodiumRiskScore}</p></div><div className="rounded-lg border p-3"><p className="text-sm text-muted-foreground">Additive Risk Score</p><p className="text-2xl font-bold">{analysisResult.additiveRiskScore}</p></div></div>
              <div className="rounded-lg border border-amber-200 bg-amber-50 p-3"><p className="mb-2 font-semibold flex items-center gap-2"><ShieldAlert className="h-4 w-4" />AI Recommendation</p><ul className="space-y-1 text-sm">{analysisResult.explanation.map((x) => <li key={x}>- {x}</li>)}</ul></div>
              <div className="rounded-lg border border-green-200 bg-green-50 p-3"><p className="mb-2 font-semibold flex items-center gap-2"><CheckCircle className="h-4 w-4" />Suggestions</p><ul className="space-y-1 text-sm">{analysisResult.suggestions.map((x) => <li key={x}>- {x}</li>)}</ul></div>
              <div className="text-xs text-muted-foreground rounded-lg bg-muted/30 p-3"><Info className="mr-1 inline h-3 w-3" />Decision logic uses your profile and threshold rules. This is guidance, not medical diagnosis.</div>
            </CardContent>
          </Card>
        )}
      </CardContent>
    </Card>
  );
}

