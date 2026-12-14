/**
 * Shared daily waste generator for Lasang & Tibungco branch seeders.
 *
 * Narrative & statistical profile:
 * - Pre-AI Era (2025-10-01 to 2026-10-14): High manual overbaking waste, with
 *   periodic spike days where waste cost exceeds that day's sales income.
 * - AI Prediction Era (2026-10-15 to 2026-12-07): BakeWise AI accuracy sharply
 *   limits waste to a controlled residual level (~2.5% - 5.7% of daily income)
 *   rather than eliminating it completely to zero.
 */

const PRE_AI_REASONS = [
  'Pre-AI Manual Overbaking Spoilage',
  'Unpredicted Slow Foot Traffic Unsold',
  'Expired Shelf Display Overstock',
  'Overproduction End-of-Day Waste'
];

const AI_ERA_REASONS = [
  'AI-Minimized End-of-Day Residual',
  'Minor Display Handling Trim',
  'Evening Cooling / Slicing Scrap'
];

function createMixedRng(a, b, c) {
  let h = (a * 374761393 + b * 668265263 + c * 2147483647) | 0;
  h = Math.imul(h ^ (h >>> 13), 1274126177);
  h = h ^ (h >>> 16);
  let s = (Math.abs(h) % 2147483646) + 1;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function getDemandFactor(dateStr, dow) {
  // Authentic bakery demand curve: softer Mon/Tue, building mid-week, strong Fri-Sun + payday surge
  const dowMult = [1.36, 0.72, 0.78, 0.90, 1.02, 1.24, 1.44][dow];
  const dayOfMonth = parseInt(dateStr.slice(8, 10), 10);
  const paydayBoost = (dayOfMonth === 15 || dayOfMonth === 16 || dayOfMonth === 30 || dayOfMonth === 31 || dayOfMonth === 1) ? 1.12 : 1.0;
  return dowMult * paydayBoost;
}

function generateDayWasteRows({ products, branchId, dateStr, dayIdx, dayRevenue, wasteTimeStr, createRng }) {
  const rng = createRng((dayIdx + 1) * 700003 + branchId * 911);
  const isPreAiEra = dateStr <= '2026-10-14';
  const rows = [];
  const dayWastedByProduct = {};

  if (!products || products.length === 0 || dayRevenue <= 0) {
    return { rows, dayWastedByProduct, totalWasteCost: 0 };
  }

  const cakesAndCookies = products.filter(p => p.category === 'Cakes' || p.category === 'Cookies');
  const breadsAndPastries = products.filter(p => p.category === 'Bread' || p.category === 'Pastries');

  if (isPreAiEra) {
    // Synchronized spike cadence (~2 days/month) so individual branches and All Branches show waste > income sometimes while keeping annual Net Profit positive
    const isSpikeDay = (dayIdx % 14 === 5);
    const ratio = isSpikeDay
      ? (1.08 + rng() * 0.14) // 108% - 122% of daily income (exceeds income)
      : (0.13 + rng() * 0.09); // 13% - 22% of daily income (high pre-AI baseline waste)
    const targetCost = dayRevenue * ratio;

    // Pick 4 to 6 varied products (include high-cost items on spike days to keep unit counts realistic)
    const selected = [];
    const usedIds = new Set();

    const cakePickCount = isSpikeDay ? 2 : (rng() < 0.5 ? 1 : 0);
    for (let i = 0; i < cakePickCount && cakesAndCookies.length > 0; i++) {
      const pool = cakesAndCookies.filter(p => !usedIds.has(p.id) && (!isSpikeDay || p.cost >= 90));
      const fallbackPool = cakesAndCookies.filter(p => !usedIds.has(p.id));
      const src = pool.length > 0 ? pool : fallbackPool;
      if (src.length > 0) {
        const picked = src[Math.floor(rng() * src.length)];
        usedIds.add(picked.id);
        selected.push(picked);
      }
    }

    const totalItemSlots = isSpikeDay ? 5 : 4;
    while (selected.length < totalItemSlots) {
      const src = breadsAndPastries.filter(p => !usedIds.has(p.id));
      const fallback = products.filter(p => !usedIds.has(p.id));
      const pool = src.length > 0 ? src : fallback;
      if (pool.length === 0) break;
      const picked = pool[Math.floor(rng() * pool.length)];
      usedIds.add(picked.id);
      selected.push(picked);
    }

    let remainingTarget = targetCost;
    for (let idx = 0; idx < selected.length; idx++) {
      const wp = selected[idx];
      const slotsLeft = selected.length - idx;
      const sliceTarget = slotsLeft === 1
        ? remainingTarget
        : remainingTarget * (idx === 0 && isSpikeDay ? 0.38 : (1 / slotsLeft) * (0.85 + rng() * 0.3));
      const minQty = wp.category === 'Cakes' && wp.cost >= 200 ? 2 : 4;
      const qty = Math.max(minQty, Math.round(sliceTarget / wp.cost));
      const lineCost = qty * wp.cost;
      remainingTarget = Math.max(0, remainingTarget - lineCost);

      dayWastedByProduct[wp.id] = (dayWastedByProduct[wp.id] || 0) + qty;
      rows.push({
        product_id: wp.id,
        qty,
        cost: wp.cost,
        reason: PRE_AI_REASONS[(dayIdx + idx) % PRE_AI_REASONS.length],
        date: dateStr,
        branch_id: branchId,
        created_at: `${dateStr} ${wasteTimeStr}`
      });
    }

    // Strictly guarantee waste cost exceeds dayRevenue on every spike day
    if (isSpikeDay && rows.length > 0) {
      let currentCost = rows.reduce((sum, r) => sum + (r.qty * r.cost), 0);
      if (currentCost <= dayRevenue * 1.05) {
        const deficit = (dayRevenue * 1.12) - currentCost;
        const boostRow = rows[0];
        const extraQty = Math.ceil(deficit / boostRow.cost);
        boostRow.qty += extraQty;
        dayWastedByProduct[boostRow.product_id] += extraQty;
      }
    }
  } else {
    // AI prediction era (2026-10-15 to 2026-12-14): limited but non-zero waste (~2.5% - 4.5% of daily income)
    const ratio = 0.025 + rng() * 0.020;
    const targetCost = Math.max(120, dayRevenue * ratio);
    const numRows = rng() < 0.45 ? 2 : 3;

    const affordablePool = breadsAndPastries.filter(p => p.cost <= 80);
    const srcPool = affordablePool.length >= numRows ? affordablePool : products;
    const usedIds = new Set();
    const selected = [];

    for (let i = 0; i < numRows; i++) {
      const avail = srcPool.filter(p => !usedIds.has(p.id));
      if (avail.length === 0) break;
      const picked = avail[Math.floor(rng() * avail.length)];
      usedIds.add(picked.id);
      selected.push(picked);
    }

    let remainingTarget = targetCost;
    for (let idx = 0; idx < selected.length; idx++) {
      const wp = selected[idx];
      const slotsLeft = selected.length - idx;
      const sliceTarget = slotsLeft === 1
        ? remainingTarget
        : remainingTarget / slotsLeft;
      const qty = Math.max(2, Math.min(18, Math.round(sliceTarget / wp.cost)));
      const lineCost = qty * wp.cost;
      remainingTarget = Math.max(0, remainingTarget - lineCost);

      dayWastedByProduct[wp.id] = (dayWastedByProduct[wp.id] || 0) + qty;
      rows.push({
        product_id: wp.id,
        qty,
        cost: wp.cost,
        reason: AI_ERA_REASONS[(dayIdx + idx) % AI_ERA_REASONS.length],
        date: dateStr,
        branch_id: branchId,
        created_at: `${dateStr} ${wasteTimeStr}`
      });
    }
  }

  const totalWasteCost = rows.reduce((sum, r) => sum + (r.qty * r.cost), 0);
  return { rows, dayWastedByProduct, totalWasteCost };
}

function generateMorningTimes(dayIdx, count, cutoffHhMmSs = '09:48:00') {
  const [ch, cm, cs] = cutoffHhMmSs.split(':').map(Number);
  const cutoffSec = (ch * 3600) + (cm * 60) + (cs || 0);
  const maxAllowedSec = Math.max(6 * 3600, cutoffSec - 10); // strictly before cutoff (e.g. <= 09:47:50)
  const startSec = (5 * 3600) + (6 * 60) + ((dayIdx * 37) % 90);
  const totalSpan = Math.max(count * 2, maxAllowedSec - startSec);

  const weights = [];
  for (let i = 0; i < count - 1; i++) {
    const frac = i / Math.max(1, count - 1);
    const hour = (startSec + frac * totalSpan) / 3600;
    const density = (hour >= 6.5 && hour <= 9.0) ? 1.8 : 1.0;
    const pseudo = ((dayIdx * 521 + (i + 1) * 293) % 1000) / 1000.0;
    weights.push((1.0 / density) * (0.75 + 0.5 * pseudo));
  }
  const sumW = weights.reduce((a, b) => a + b, 0) || 1;
  const fmt = (sec) => {
    const clamped = Math.min(maxAllowedSec, Math.max(startSec, Math.round(sec)));
    const h = Math.floor(clamped / 3600);
    const m = Math.floor((clamped % 3600) / 60);
    const s = clamped % 60;
    return `${String(h).padStart(2, '0')}:${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
  };

  const times = [fmt(startSec)];
  let cur = startSec;
  let lastSec = startSec;
  for (let i = 0; i < weights.length; i++) {
    cur += (weights[i] / sumW) * totalSpan;
    let rounded = Math.round(cur);
    if (rounded <= lastSec) rounded = lastSec + 1;
    if (rounded > maxAllowedSec) rounded = maxAllowedSec;
    lastSec = rounded;
    times.push(fmt(rounded));
  }
  return times;
}

module.exports = { generateDayWasteRows, createMixedRng, getDemandFactor, generateMorningTimes };
