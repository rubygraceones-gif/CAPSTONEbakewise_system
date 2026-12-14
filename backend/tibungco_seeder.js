/**
 * ROSE BAKESHOP x BAKEWISE - TIBUNGCO BRANCH SEEDER
 * Target Branch: Tibungco 1 (dynamically resolved via bw_branches)
 * Coverage: October 1, 2025 to December 7, 2026 (433 calendar days)
 * Volume: 50 to 56 completed POS transactions per day (minimum 50 daily, slightly lower than Lasang)
 * Catalog: 36 Rose Bakeshop products across Bread, Pastries, Cakes, and Cookies
 */

const { generateDayTimes } = require('./auto_seeder');
const { generateDayWasteRows, createMixedRng, getDemandFactor, generateMorningTimes } = require('./waste_seeder_helper');

const TIBUNGCO_PRODUCTS = [
  // Breads & Loaves (9)
  { id: 'tb_b1', name: 'Spanish Bread (6 pcs)', category: 'Bread', price: 40.00, cost: 22.00, unit: 'pack', shelf_life: 2, repurpose: 'Bread Pudding Base', weight: 10 },
  { id: 'tb_b2', name: 'Sweet Desal (6 pcs)', category: 'Bread', price: 40.00, cost: 22.00, unit: 'pack', shelf_life: 2, repurpose: 'Fine Breadcrumbs or Garlic Croutons', weight: 10 },
  { id: 'tb_b3', name: 'Monay (6 pcs)', category: 'Bread', price: 40.00, cost: 22.00, unit: 'pack', shelf_life: 3, repurpose: 'Toasted Bread Cubes or Bread Pudding', weight: 9 },
  { id: 'tb_b4', name: 'Half-Moon Bread (6 pcs)', category: 'Bread', price: 40.00, cost: 22.00, unit: 'pack', shelf_life: 2, repurpose: 'Sweet Bread Pudding', weight: 8 },
  { id: 'tb_b5', name: 'Pandesiosa Bread', category: 'Bread', price: 60.00, cost: 34.00, unit: 'pack', shelf_life: 2, repurpose: 'Garlic Croutons or Fine Breadcrumbs', weight: 9 },
  { id: 'tb_b6', name: 'Cream Bread (Medium Loaf)', category: 'Bread', price: 79.00, cost: 44.00, unit: 'loaf', shelf_life: 4, repurpose: 'Cinnamon Bread Pudding or French Toast Sliders', weight: 8 },
  { id: 'tb_b7', name: 'Wheat Loaf', category: 'Bread', price: 87.00, cost: 49.00, unit: 'loaf', shelf_life: 4, repurpose: 'Whole Wheat Croutons or Breadcrumbs', weight: 6 },
  { id: 'tb_b8', name: 'Rose Tasty Cream Bread (Loaf)', category: 'Bread', price: 93.33, cost: 52.00, unit: 'loaf', shelf_life: 4, repurpose: 'Classic Bread Pudding or French Toast', weight: 8 },
  { id: 'tb_b9', name: 'Yema Pastel Pull-Apart Bread', category: 'Bread', price: 113.00, cost: 64.00, unit: 'pack', shelf_life: 3, repurpose: 'Caramelized Yema Bread Pudding', weight: 7 },

  // Pastries & Snacks (7)
  { id: 'tb_p1', name: 'Toasted Siopao', category: 'Pastries', price: 25.00, cost: 14.00, unit: 'pcs', shelf_life: 2, repurpose: 'N/A', weight: 11 },
  { id: 'tb_p2', name: 'Banana Slice (2 slices)', category: 'Pastries', price: 26.60, cost: 15.00, unit: 'pack', shelf_life: 3, repurpose: 'Banana Cake Trifle Crumbs', weight: 8 },
  { id: 'tb_p3', name: 'Pineapple Slice (2 slices)', category: 'Pastries', price: 26.67, cost: 15.00, unit: 'pack', shelf_life: 3, repurpose: 'Pineapple Pastry Crumble', weight: 7 },
  { id: 'tb_p4', name: 'Hopia (3 pcs)', category: 'Pastries', price: 32.00, cost: 18.00, unit: 'pack', shelf_life: 4, repurpose: 'Pastry Crust Crumb Base', weight: 8 },
  { id: 'tb_p5', name: 'Sweet Torta (3 pcs)', category: 'Pastries', price: 32.00, cost: 18.00, unit: 'pack', shelf_life: 4, repurpose: 'Torta Trifle Parfait Base', weight: 8 },
  { id: 'tb_p6', name: 'Crinkles (5 pcs)', category: 'Pastries', price: 53.33, cost: 30.00, unit: 'pack', shelf_life: 5, repurpose: 'Chocolate Crinkle Dessert Topping', weight: 7 },
  { id: 'tb_p7', name: 'Sweet Sesame Ube Pastel', category: 'Pastries', price: 135.00, cost: 76.00, unit: 'pack', shelf_life: 3, repurpose: 'Ube Bread Pudding Base', weight: 5 },

  // Cakes & Mini Cakes (9)
  { id: 'tb_c1', name: 'Jelly Roll Yema (Slice)', category: 'Cakes', price: 26.67, cost: 15.00, unit: 'slice', shelf_life: 3, repurpose: 'Yema Cake Pops', weight: 7 },
  { id: 'tb_c2', name: 'Confetti Cake (Mini)', category: 'Cakes', price: 300.00, cost: 168.00, unit: 'box', shelf_life: 5, repurpose: 'Confetti Cake Pops', weight: 3 },
  { id: 'tb_c3', name: 'Almond Temptation Cake (Mini)', category: 'Cakes', price: 326.67, cost: 182.00, unit: 'box', shelf_life: 5, repurpose: 'Almond Cake Truffles', weight: 3 },
  { id: 'tb_c4', name: 'Mochaholic (Whole)', category: 'Cakes', price: 532.00, cost: 298.00, unit: 'box', shelf_life: 5, repurpose: 'Mocha Truffle Cake Pops', weight: 2 },
  { id: 'tb_c5', name: 'Cookie Crunch Cake (Whole)', category: 'Cakes', price: 532.00, cost: 298.00, unit: 'box', shelf_life: 5, repurpose: 'Cookies & Cream Cake Jars', weight: 2 },
  { id: 'tb_c6', name: 'Almond Temptation Cake (Big)', category: 'Cakes', price: 532.00, cost: 298.00, unit: 'box', shelf_life: 5, repurpose: 'Almond Cake Truffles', weight: 2 },
  { id: 'tb_c7', name: 'Ube Duo (Whole)', category: 'Cakes', price: 598.60, cost: 335.00, unit: 'box', shelf_life: 5, repurpose: 'Ube Cake Trifle Cups', weight: 2 },
  { id: 'tb_c8', name: 'Black Forest Cake', category: 'Cakes', price: 599.00, cost: 335.00, unit: 'box', shelf_life: 5, repurpose: 'Chocolate Cherry Cake Pops', weight: 2 },
  { id: 'tb_c9', name: 'White Simplicity Cake', category: 'Cakes', price: 600.00, cost: 336.00, unit: 'box', shelf_life: 5, repurpose: 'Vanilla Cake Pops', weight: 2 },

  // Cookies (11)
  { id: 'tb_k1', name: 'Double Body (Packed)', category: 'Cookies', price: 73.33, cost: 40.00, unit: 'pack', shelf_life: 14, repurpose: 'Cookie Crumb Pie Crust', weight: 5 },
  { id: 'tb_k2', name: 'Ugoy-Ugoy', category: 'Cookies', price: 73.30, cost: 40.00, unit: 'pack', shelf_life: 14, repurpose: 'Crushed Biscuit Topping', weight: 5 },
  { id: 'tb_k3', name: 'Neiman Bites', category: 'Cookies', price: 80.00, cost: 44.00, unit: 'pack', shelf_life: 14, repurpose: 'Cookie Crumble Dessert Base', weight: 5 },
  { id: 'tb_k4', name: 'Brownie Crinkle Bites', category: 'Cookies', price: 80.00, cost: 44.00, unit: 'pack', shelf_life: 10, repurpose: 'Brownie Sundae Crumbles', weight: 6 },
  { id: 'tb_k5', name: 'Choco Chips Bites', category: 'Cookies', price: 100.00, cost: 55.00, unit: 'pack', shelf_life: 14, repurpose: 'Choco Chip Parfait Crumble', weight: 5 },
  { id: 'tb_k6', name: 'Egg Cookies', category: 'Cookies', price: 106.70, cost: 58.00, unit: 'pack', shelf_life: 14, repurpose: 'Sweet Biscuit Crust', weight: 4 },
  { id: 'tb_k7', name: 'Peanut Cookies', category: 'Cookies', price: 135.00, cost: 74.00, unit: 'pack', shelf_life: 14, repurpose: 'Peanut Cookie Crumble', weight: 4 },
  { id: 'tb_k8', name: 'Otap', category: 'Cookies', price: 133.33, cost: 72.00, unit: 'pack', shelf_life: 14, repurpose: 'Flaky Pastry Crumb Topping', weight: 5 },
  { id: 'tb_k9', name: 'Crispy Baked Patatas', category: 'Cookies', price: 160.00, cost: 88.00, unit: 'pack', shelf_life: 14, repurpose: 'Savory Baked Crumbs', weight: 4 },
  { id: 'tb_k10', name: 'Lengua de Gato', category: 'Cookies', price: 180.00, cost: 98.00, unit: 'pack', shelf_life: 14, repurpose: 'Butter Cookie Crust', weight: 4 },
  { id: 'tb_k11', name: 'Danish Butter Cookies', category: 'Cookies', price: 180.00, cost: 98.00, unit: 'pack', shelf_life: 21, repurpose: 'Butter Cookie Tart Base', weight: 3 }
];

function createRng(seed) {
  let s = seed % 2147483647;
  if (s <= 0) s += 2147483646;
  return () => {
    s = (s * 16807) % 2147483647;
    return (s - 1) / 2147483646;
  };
}

function addDays(dateStr, days) {
  const d = new Date(`${dateStr}T00:00:00Z`);
  d.setUTCDate(d.getUTCDate() + days);
  const y = d.getUTCFullYear();
  const m = String(d.getUTCMonth() + 1).padStart(2, '0');
  const day = String(d.getUTCDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function getDateRange() {
  // October 1, 2025 to December 14, 2026 (440 calendar days)
  const dates = [];
  const cur = new Date('2025-10-01T00:00:00Z');
  const end = new Date('2026-12-14T00:00:00Z');
  while (cur <= end) {
    const y = cur.getUTCFullYear();
    const m = String(cur.getUTCMonth() + 1).padStart(2, '0');
    const d = String(cur.getUTCDate()).padStart(2, '0');
    dates.push(`${y}-${m}-${d}`);
    cur.setUTCDate(cur.getUTCDate() + 1);
  }
  return dates;
}

async function runTibungcoSeeder(queryDb) {
  console.log('========================================================================');
  console.log('TIBUNGCO SEEDER: 36 ROSE BAKESHOP PRODUCTS (Oct 1, 2025 - Dec 14, 2026 09:48)');
  console.log('========================================================================');

  // 1. Resolve Tibungco branch
  const brRes = await queryDb("SELECT id, name FROM bw_branches WHERE LOWER(name) LIKE '%tibungco%' ORDER BY id ASC LIMIT 1");
  const tibungco = brRes.rows && brRes.rows[0];
  if (!tibungco) {
    throw new Error('No Tibungco branch found in bw_branches. Please register Tibungco branch first.');
  }
  const branchId = parseInt(tibungco.id);
  const branchName = tibungco.name;
  console.log(`Target Branch: ${branchName} (ID: ${branchId})`);

  // 2. Resolve Tibungco cashier & baker names
  let cashierName = 'Ruby Grace';
  let bakerName = 'Jericho Ramos';
  try {
    const uRes = await queryDb("SELECT name, role FROM bw_users WHERE branch_id = $1", [branchId]);
    const salesUser = (uRes.rows || []).find(u => u.role === 'sales');
    const prodUser = (uRes.rows || []).find(u => u.role === 'production');
    if (salesUser && salesUser.name) cashierName = salesUser.name;
    if (prodUser && prodUser.name) bakerName = prodUser.name;
  } catch (e) {}

  // Helper high-speed batch insert (500 rows per statement)
  async function batchInsert(table, columns, rows, chunkSize = 500) {
    if (!rows || rows.length === 0) return;
    for (let i = 0; i < rows.length; i += chunkSize) {
      const chunk = rows.slice(i, i + chunkSize);
      const valueClauses = [];
      const params = [];
      let pIdx = 1;
      for (const r of chunk) {
        const placeholders = [];
        for (const col of columns) {
          placeholders.push(`$${pIdx++}`);
          params.push(r[col] !== undefined ? r[col] : null);
        }
        valueClauses.push(`(${placeholders.join(', ')})`);
      }
      const sql = `INSERT INTO ${table} (${columns.join(', ')}) VALUES ${valueClauses.join(', ')}`;
      await queryDb(sql, params);
    }
  }

  // 3. Upsert all 36 Tibungco products scoped to branch_id = branchId
  for (const p of TIBUNGCO_PRODUCTS) {
    const existing = await queryDb("SELECT id FROM bw_products WHERE id = $1", [p.id]);
    if (existing.rows && existing.rows.length > 0) {
      await queryDb(
        "UPDATE bw_products SET name = $1, category = $2, price = $3, cost = $4, shelf_life_days = $5, repurpose_recipe = $6, branch_id = $7, unit = $8, status = 'Active' WHERE id = $9",
        [p.name, p.category, p.price, p.cost, p.shelf_life, p.repurpose, branchId, p.unit, p.id]
      );
    } else {
      await queryDb(
        "INSERT INTO bw_products (id, name, category, price, cost, shelf_life_days, repurpose_recipe, branch_id, unit, status, description) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, 'Active', $10)",
        [p.id, p.name, p.category, p.price, p.cost, p.shelf_life, p.repurpose, branchId, p.unit, `${branchName} ${p.category}`]
      );
    }
  }
  console.log(`Upserted ${TIBUNGCO_PRODUCTS.length} Rose Bakeshop products for ${branchName} (ID: ${branchId}).`);

  // 4. Clean ONLY previous Tibungco seeded data (never touches Lasang)
  try {
    await queryDb("DELETE FROM bw_pos_transaction_items WHERE transaction_id IN (SELECT id FROM bw_pos_transactions WHERE branch_id = $1)", [branchId]);
  } catch (e) {}
  await queryDb("DELETE FROM bw_pos_transactions WHERE branch_id = $1", [branchId]);
  await queryDb("DELETE FROM bw_sales WHERE branch_id = $1", [branchId]);
  await queryDb("DELETE FROM bw_production WHERE branch_id = $1", [branchId]);
  await queryDb("DELETE FROM bw_waste WHERE branch_id = $1", [branchId]);
  await queryDb("DELETE FROM bw_inventory WHERE branch_id = $1", [branchId]);
  try { await queryDb("DELETE FROM bw_inventory_batches WHERE branch_id = $1", [branchId]); } catch (e) {}
  try { await queryDb("DELETE FROM bw_inventory_movements WHERE branch_id = $1", [branchId]); } catch (e) {}
  try { await queryDb("DELETE FROM bw_repurpose_logs WHERE branch_id = $1", [branchId]); } catch (e) {}

  // Build weighted product picker pool + Bread / Other sub-pools for natural bakery basket mix
  const weightedPool = [];
  const breadPool = [];
  const otherPool = [];
  for (const p of TIBUNGCO_PRODUCTS) {
    for (let w = 0; w < p.weight; w++) {
      weightedPool.push(p);
      if (p.category === 'Bread') breadPool.push(p);
      else otherPool.push(p);
    }
  }

  const dates = getDateRange(); // 433 days: 2025-10-01 to 2026-12-07
  let totalTransactions = 0;
  let totalSalesLines = 0;
  let totalRevenue = 0;
  let totalWasteRecords = 0;
  let totalWasteCost = 0;
  let preAiWasteCost = 0;
  let aiEraWasteCost = 0;
  let preAiDaysExceedingIncome = 0;
  let totalProductionRecords = 0;
  let minDaily = Infinity;
  let maxDaily = 0;

  // Process in 15-day windows for fast bulk SQL execution
  const BLOCK_DAYS = 15;
  for (let blockStart = 0; blockStart < dates.length; blockStart += BLOCK_DAYS) {
    const blockEnd = Math.min(dates.length, blockStart + BLOCK_DAYS);
    const blockTxBatch = [];
    const blockSalesBatch = [];
    const blockProdBatch = [];
    const blockBatchRows = [];
    const blockMovements = [];
    const blockWasteBatch = [];
    const blockRepurposeBatch = [];

    for (let dayIdx = blockStart; dayIdx < blockEnd; dayIdx++) {
      const dateStr = dates[dayIdx];
      const dateClean = dateStr.replace(/-/g, '');
      const dayObj = new Date(`${dateStr}T00:00:00+08:00`);
      const dow = dayObj.getDay(); // 0 Sun, 6 Sat
      const isWeekend = (dow === 0 || dow === 6);
      const demandFactor = getDemandFactor(dateStr, dow);
      const dayRng = createMixedRng(dayIdx + 1, branchId, 991);

      // Minimum 50 daily sales (50 - 57/day, slightly lower than Lasang's 55 - 68/day)
      const normFactor = Math.max(0, Math.min(1, (demandFactor - 0.72) / (1.44 * 1.12 - 0.72)));
      const txCount = Math.min(57, Math.max(50, Math.round(50 + normFactor * 7 + (dayRng() - 0.5) * 0.8)));

      if (txCount < minDaily) minDaily = txCount;
      if (txCount > maxDaily) maxDaily = txCount;

      const isCutoffDay = (dateStr === '2026-12-14');
      const dayTimes = isCutoffDay
        ? generateMorningTimes(dayIdx + 17, txCount, '09:48:00')
        : generateDayTimes((dayIdx % 31) + 40, txCount);

      const prodMin = 10 + ((dayIdx * 7 + 9) % 25);
      const prodSec = (dayIdx * 17 + 11) % 60;
      const prodTimeStr = `05:${String(prodMin).padStart(2, '0')}:${String(prodSec).padStart(2, '0')}`;
      const expMin = 15 + ((dayIdx * 13 + 7) % 40);
      const expTimeStr = `18:${String(expMin).padStart(2, '0')}:00`;
      const wasteMin = 20 + ((dayIdx * 9 + 5) % 35);
      const wasteTimeStr = isCutoffDay
        ? `09:${String(32 + (dayIdx % 10)).padStart(2, '0')}:00`
        : `19:${String(wasteMin).padStart(2, '0')}:00`;
      const movMin = 40 + ((dayIdx * 5 + 3) % 18);
      const movTimeStr = isCutoffDay
        ? `09:${String(44 + (dayIdx % 3)).padStart(2, '0')}:00`
        : `20:${String(movMin).padStart(2, '0')}:00`;

      const daySoldByProduct = {};
      let dayRevenue = 0;

      for (let txSeq = 1; txSeq <= txCount; txSeq++) {
        const rng = createMixedRng(dayIdx + 1, txSeq, branchId);
        const timeStr = dayTimes[txSeq - 1];
        const createdAt = `${dateStr} ${timeStr}`;
        const txNum = `POS-B${branchId}-${dateClean}-${String(txSeq).padStart(3, '0')}`;

        // 1 to 2 distinct products per transaction scaled with weekday/weekend demand
        const twoLineProb = Math.min(0.88, Math.max(0.15, (demandFactor - 0.55) * 0.88));
        const numLines = rng() < twoLineProb ? 2 : 1;
        const chosenIds = new Set();
        const selectedItems = [];
        let subtotal = 0;

        for (let l = 0; l < numLines; l++) {
          const useBread = l === 0 ? (rng() < 0.75) : (rng() < 0.40);
          const pool = useBread ? breadPool : otherPool;
          let p = pool[Math.floor(rng() * pool.length)];
          let tries = 0;
          while (chosenIds.has(p.id) && tries < 10) {
            p = weightedPool[Math.floor(rng() * weightedPool.length)];
            tries++;
          }
          if (chosenIds.has(p.id)) continue;
          chosenIds.add(p.id);

          let qty = 1;
          if (p.category === 'Bread' || p.category === 'Pastries') {
            const pack2Prob = Math.min(0.85, Math.max(0.10, (demandFactor - 0.60) * 0.90));
            qty = rng() < pack2Prob ? 2 : 1;
          } else if (p.category === 'Cookies') {
            qty = rng() < (0.18 * demandFactor) ? 2 : 1;
          }

          const lineSubtotal = Math.round(qty * p.price * 100) / 100;
          subtotal += lineSubtotal;
          selectedItems.push({
            product_id: p.id,
            qty,
            price: p.price,
            subtotal: lineSubtotal
          });

          daySoldByProduct[p.id] = (daySoldByProduct[p.id] || 0) + qty;
          blockSalesBatch.push({
            product_id: p.id,
            qty,
            price: p.price,
            date: dateStr,
            cashier: cashierName,
            branch_id: branchId,
            created_at: createdAt
          });
        }

        subtotal = Math.round(subtotal * 100) / 100;
        const total = subtotal;
        dayRevenue += total;
        totalRevenue += total;

        const bills = [50, 100, 200, 500, 1000];
        const tender = bills.find(b => b >= total) || Math.ceil(total / 100) * 100;
        const change = Math.round((tender - total) * 100) / 100;

        blockTxBatch.push({
          transaction_number: txNum,
          branch_id: branchId,
          cashier: cashierName,
          subtotal,
          discount: 0.00,
          total,
          payment_amount: tender,
          change_amount: change,
          payment_method: 'Cash',
          status: 'Completed',
          date: dateStr,
          created_at: createdAt,
          items: selectedItems
        });
      }

      // Generate era-calibrated waste first so production & batch remaining quantities stay aligned
      const dayWaste = generateDayWasteRows({
        products: TIBUNGCO_PRODUCTS,
        branchId,
        dateStr,
        dayIdx,
        dayRevenue,
        wasteTimeStr,
        createRng
      });
      if (dayWaste.rows.length > 0) {
        blockWasteBatch.push(...dayWaste.rows);
        totalWasteRecords += dayWaste.rows.length;
        totalWasteCost += dayWaste.totalWasteCost;
        if (dateStr <= '2026-10-14') {
          preAiWasteCost += dayWaste.totalWasteCost;
          if (dayWaste.totalWasteCost > dayRevenue) preAiDaysExceedingIncome++;
        } else {
          aiEraWasteCost += dayWaste.totalWasteCost;
        }
      }

      const activeProductIds = Array.from(new Set([...Object.keys(daySoldByProduct), ...Object.keys(dayWaste.dayWastedByProduct)]));
      for (const pId of activeProductIds) {
        const p = TIBUNGCO_PRODUCTS.find(x => x.id === pId);
        if (!p) continue;
        const soldQty = daySoldByProduct[pId] || 0;
        const wastedQty = dayWaste.dayWastedByProduct[pId] || 0;
        const buffer = p.category === 'Cakes' ? 1 : (isWeekend ? 4 : 2);
        const bakeQty = Math.max(p.category === 'Cakes' ? 2 : 5, soldQty + wastedQty + buffer);
        const expStr = addDays(dateStr, p.shelf_life);

        blockProdBatch.push({
          product_id: pId,
          planned: bakeQty,
          actual: bakeQty,
          date: dateStr,
          baker: bakerName,
          status: 'Completed',
          code: `PRD-B${branchId}-${pId}-${dateClean}`,
          branch_id: branchId,
          created_at: `${dateStr} ${prodTimeStr}`
        });
        totalProductionRecords++;

        blockBatchRows.push({
          batch_number: `BAT-B${branchId}-${pId}-${dateClean}`,
          product_id: pId,
          branch_id: branchId,
          quantity_produced: bakeQty,
          quantity_remaining: Math.max(0, bakeQty - soldQty - wastedQty),
          production_date: dateStr,
          expiry_date: expStr,
          production_time: prodTimeStr,
          expiry_time: expTimeStr,
          freshness_degradation: dayIdx < dates.length - 3 ? 100 : 25,
          status: dayIdx < dates.length - 3 ? 'Expired' : 'Fresh',
          food_safety_status: dayIdx < dates.length - 3 ? 'Unsafe' : 'Safe',
          created_at: `${dateStr} ${prodTimeStr}`
        });
      }

      if (dayIdx >= dates.length - 60) {
        const soldProductIds = Object.keys(daySoldByProduct);
        for (const pId of soldProductIds.slice(0, 8)) {
          blockMovements.push({
            product_id: pId,
            branch_id: branchId,
            quantity: daySoldByProduct[pId] || 1,
            movement_type: 'Out - Sale',
            notes: `Daily POS sales summary for ${dateStr} (Cashier: ${cashierName})`,
            created_at: `${dateStr} ${movTimeStr}`
          });
        }
      }

      // Repurpose logs every 16th day
      if (dayIdx % 16 === 7) {
        const rp = TIBUNGCO_PRODUCTS[dayIdx % 5];
        blockRepurposeBatch.push({
          batch_id: `BAT-B${branchId}-${rp.id}-${dateClean}`,
          product_id: rp.id,
          product_name: rp.name,
          quantity: 4,
          target_recipe: rp.repurpose || 'Bread Crumbs',
          branch_id: branchId,
          timestamp: isCutoffDay ? `${dateStr} 09:39:00` : `${dateStr} 16:30:00`
        });
      }

      totalTransactions += txCount;
    }

    totalSalesLines += blockSalesBatch.length;

    await batchInsert('bw_pos_transactions', [
      'transaction_number', 'branch_id', 'cashier', 'subtotal', 'discount', 'total',
      'payment_amount', 'change_amount', 'payment_method', 'status', 'date', 'created_at'
    ], blockTxBatch);

    const startD = dates[blockStart];
    const endD = dates[blockEnd - 1];
    const insertedRes = await queryDb(
      "SELECT id, transaction_number FROM bw_pos_transactions WHERE branch_id = $1 AND date >= $2 AND date <= $3",
      [branchId, startD, endD]
    );
    const txIdMap = {};
    (insertedRes.rows || []).forEach(r => { txIdMap[r.transaction_number] = r.id; });

    const blockTxItems = [];
    for (const tx of blockTxBatch) {
      const realId = txIdMap[tx.transaction_number];
      if (!realId) continue;
      for (const item of tx.items) {
        blockTxItems.push({
          transaction_id: realId,
          product_id: item.product_id,
          quantity: item.qty,
          unit_price: item.price,
          subtotal: item.subtotal
        });
      }
    }
    if (blockTxItems.length > 0) {
      await batchInsert('bw_pos_transaction_items', ['transaction_id', 'product_id', 'quantity', 'unit_price', 'subtotal'], blockTxItems);
    }

    if (blockSalesBatch.length > 0) {
      await batchInsert('bw_sales', ['product_id', 'qty', 'price', 'date', 'cashier', 'branch_id', 'created_at'], blockSalesBatch);
    }
    if (blockProdBatch.length > 0) {
      await batchInsert('bw_production', ['product_id', 'planned', 'actual', 'date', 'baker', 'status', 'code', 'branch_id', 'created_at'], blockProdBatch);
    }
    if (blockBatchRows.length > 0) {
      try {
        await batchInsert('bw_inventory_batches', [
          'batch_number', 'product_id', 'branch_id', 'quantity_produced', 'quantity_remaining',
          'production_date', 'expiry_date', 'production_time', 'expiry_time', 'freshness_degradation', 'status', 'food_safety_status', 'created_at'
        ], blockBatchRows);
      } catch (e) {}
    }
    if (blockMovements.length > 0) {
      try {
        await batchInsert('bw_inventory_movements', ['product_id', 'branch_id', 'quantity', 'movement_type', 'notes', 'created_at'], blockMovements);
      } catch (e) {}
    }
    if (blockWasteBatch.length > 0) {
      await batchInsert('bw_waste', ['product_id', 'qty', 'cost', 'reason', 'date', 'branch_id', 'created_at'], blockWasteBatch);
    }
    if (blockRepurposeBatch.length > 0) {
      try {
        await batchInsert('bw_repurpose_logs', ['batch_id', 'product_id', 'product_name', 'quantity', 'target_recipe', 'branch_id', 'timestamp'], blockRepurposeBatch);
      } catch (e) {}
    }
  }

  // 5. Seed active current inventory batches in bw_inventory for ALL 36 Tibungco products (Dec 12 - Dec 14, 2026)
  const invRows = [];
  for (let i = 0; i < TIBUNGCO_PRODUCTS.length; i++) {
    const p = TIBUNGCO_PRODUCTS[i];
    const freshProdDate = (p.shelf_life <= 2) ? '2026-12-14' : '2026-12-13';
    const freshExpDate = addDays(freshProdDate, p.shelf_life);
    const baseStock = p.category === 'Cakes'
      ? (p.price >= 500 ? 6 : 10)
      : (p.category === 'Cookies' ? 18 : (p.category === 'Pastries' ? 24 : 32));

    invRows.push({
      product_id: p.id,
      stock_level: baseStock,
      production_date: freshProdDate,
      expiry_date: freshExpDate,
      branch_id: branchId,
      batch_id: `BAT-B${branchId}-${p.id}-${freshProdDate.replace(/-/g, '')}`,
      unit: p.unit,
      status: 'In Stock',
      production_time: '05:30:00',
      expiry_time: '19:00:00'
    });

    // Near-expiry active batches for first 4 breads so Repurposing & Expiry Warning Alerts stay populated
    if (i < 4) {
      const nearProdDate = '2026-12-12';
      const nearExpDate = addDays(nearProdDate, Math.max(2, p.shelf_life));
      invRows.push({
        product_id: p.id,
        stock_level: 6,
        production_date: nearProdDate,
        expiry_date: nearExpDate,
        branch_id: branchId,
        batch_id: `BAT-B${branchId}-${p.id}-${nearProdDate.replace(/-/g, '')}`,
        unit: p.unit,
        status: 'In Stock',
        production_time: '05:25:00',
        expiry_time: '22:00:00'
      });
    }
  }

  await batchInsert('bw_inventory', [
    'product_id', 'stock_level', 'production_date', 'expiry_date',
    'branch_id', 'batch_id', 'unit', 'status', 'production_time', 'expiry_time'
  ], invRows);

  console.log(`TIBUNGCO SEEDER COMPLETE: ${totalTransactions} transactions across ${dates.length} days (${totalSalesLines} line items, PHP ${totalRevenue.toFixed(2)}).`);

  return {
    success: true,
    branch: { id: branchId, name: branchName },
    cashier: cashierName,
    baker: bakerName,
    dateRange: '2025-10-01 to 2026-12-14 09:48:00',
    daysSeeded: dates.length,
    productsSeeded: TIBUNGCO_PRODUCTS.length,
    totalTransactions,
    minDailySales: minDaily,
    maxDailySales: maxDaily,
    totalSalesLines,
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    totalProductionRecords,
    totalWasteRecords,
    totalWasteCost: Math.round(totalWasteCost * 100) / 100,
    preAiWasteCost: Math.round(preAiWasteCost * 100) / 100,
    aiEraWasteCost: Math.round(aiEraWasteCost * 100) / 100,
    preAiDaysExceedingIncome,
    activeInventoryBatches: invRows.length
  };
}

module.exports = { runTibungcoSeeder, TIBUNGCO_PRODUCTS };
