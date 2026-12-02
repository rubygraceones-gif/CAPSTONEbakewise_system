/**
 * ROSE BAKESHOP x BAKEWISE - LASANG BRANCH SEEDER
 * Target Branch: Lasang (dynamically resolved via bw_branches)
 * Coverage: October 15, 2026 to December 1, 2026 (48 calendar days)
 * Volume: 28 to 48 completed POS transactions per day (at least 25/day, higher than Tibungco 1)
 * Catalog: 43 Rose Bakeshop products across Bread, Pastries, Cookies, and Cakes
 */

const { generateDayTimes } = require('./auto_seeder');

const LASANG_PRODUCTS = [
  // Daily Breads & Loaves (11)
  { id: 'ls_b1', name: 'Spanish Bread (6 pcs)', category: 'Bread', price: 40.00, cost: 22.00, unit: 'pack', shelf_life: 2, repurpose: 'Bread Pudding Base', weight: 12 },
  { id: 'ls_b2', name: 'Sweet Desal (6 pcs)', category: 'Bread', price: 40.00, cost: 22.00, unit: 'pack', shelf_life: 2, repurpose: 'Fine Breadcrumbs or Garlic Croutons', weight: 12 },
  { id: 'ls_b3', name: 'Monay (6 pcs)', category: 'Bread', price: 40.00, cost: 22.00, unit: 'pack', shelf_life: 3, repurpose: 'Toasted Bread Cubes or Bread Pudding', weight: 10 },
  { id: 'ls_b4', name: 'Half-Moon Bread (6 pcs)', category: 'Bread', price: 40.00, cost: 22.00, unit: 'pack', shelf_life: 2, repurpose: 'Sweet Bread Pudding', weight: 9 },
  { id: 'ls_b5', name: 'Pandesiosa Bread', category: 'Bread', price: 60.00, cost: 34.00, unit: 'pack', shelf_life: 2, repurpose: 'Garlic Croutons or Fine Breadcrumbs', weight: 10 },
  { id: 'ls_b6', name: 'Sweet Sesame Ube Pastel (Loaf)', category: 'Bread', price: 70.00, cost: 39.00, unit: 'loaf', shelf_life: 3, repurpose: 'Ube Bread Pudding Base', weight: 8 },
  { id: 'ls_b7', name: 'Cream Bread (Medium Loaf)', category: 'Bread', price: 79.00, cost: 44.00, unit: 'loaf', shelf_life: 4, repurpose: 'Cinnamon Bread Pudding or French Toast Sliders', weight: 9 },
  { id: 'ls_b8', name: 'Wheat Loaf', category: 'Bread', price: 87.00, cost: 49.00, unit: 'loaf', shelf_life: 4, repurpose: 'Whole Wheat Croutons or Breadcrumbs', weight: 7 },
  { id: 'ls_b9', name: 'Rose Tasty Cream Bread (Loaf)', category: 'Bread', price: 93.33, cost: 52.00, unit: 'loaf', shelf_life: 4, repurpose: 'Classic Bread Pudding or French Toast', weight: 9 },
  { id: 'ls_b10', name: 'Yema Pastel Pull-Apart Bread', category: 'Bread', price: 113.00, cost: 64.00, unit: 'pack', shelf_life: 3, repurpose: 'Caramelized Yema Bread Pudding', weight: 7 },
  { id: 'ls_b11', name: 'Sweet Sesame Ube Pastel (Large)', category: 'Bread', price: 135.00, cost: 76.00, unit: 'pack', shelf_life: 3, repurpose: 'Ube Bread Pudding Base', weight: 6 },

  // Pastries & Snacks (6)
  { id: 'ls_p1', name: 'Toasted Siopao', category: 'Pastries', price: 25.00, cost: 14.00, unit: 'pcs', shelf_life: 2, repurpose: 'N/A', weight: 13 },
  { id: 'ls_p2', name: 'Banana Slice (2 pcs)', category: 'Pastries', price: 26.60, cost: 15.00, unit: 'pack', shelf_life: 3, repurpose: 'Banana Cake Trifle Crumbs', weight: 9 },
  { id: 'ls_p3', name: 'Pineapple Slice (2 pcs)', category: 'Pastries', price: 26.67, cost: 15.00, unit: 'pack', shelf_life: 3, repurpose: 'Pineapple Pastry Crumble', weight: 8 },
  { id: 'ls_p4', name: 'Hopia (3 pcs)', category: 'Pastries', price: 36.00, cost: 20.00, unit: 'pack', shelf_life: 4, repurpose: 'Pastry Crust Crumb Base', weight: 9 },
  { id: 'ls_p5', name: 'Sweet Torta (3 pcs)', category: 'Pastries', price: 32.00, cost: 18.00, unit: 'pack', shelf_life: 4, repurpose: 'Torta Trifle Parfait Base', weight: 9 },
  { id: 'ls_p6', name: 'Crinkles (5 pcs)', category: 'Pastries', price: 53.33, cost: 30.00, unit: 'pack', shelf_life: 5, repurpose: 'Chocolate Crinkle Dessert Topping', weight: 8 },

  // Cookies & Pasalubong (13)
  { id: 'ls_k1', name: 'Double Body (Packed)', category: 'Cookies', price: 73.33, cost: 40.00, unit: 'pack', shelf_life: 14, repurpose: 'Cookie Crumb Pie Crust', weight: 6 },
  { id: 'ls_k2', name: 'Ugoy-Ugoy', category: 'Cookies', price: 73.30, cost: 40.00, unit: 'pack', shelf_life: 14, repurpose: 'Crushed Biscuit Topping', weight: 6 },
  { id: 'ls_k3', name: 'Neiman Bites', category: 'Cookies', price: 80.00, cost: 44.00, unit: 'pack', shelf_life: 14, repurpose: 'Cookie Crumble Dessert Base', weight: 5 },
  { id: 'ls_k4', name: 'Brownie Crinkle Bites', category: 'Cookies', price: 80.00, cost: 44.00, unit: 'pack', shelf_life: 10, repurpose: 'Brownie Sundae Crumbles', weight: 6 },
  { id: 'ls_k5', name: 'Choco Chips Bites', category: 'Cookies', price: 100.00, cost: 55.00, unit: 'pack', shelf_life: 14, repurpose: 'Choco Chip Parfait Crumble', weight: 5 },
  { id: 'ls_k6', name: 'Egg Cookies', category: 'Cookies', price: 106.70, cost: 58.00, unit: 'pack', shelf_life: 14, repurpose: 'Sweet Biscuit Crust', weight: 5 },
  { id: 'ls_k7', name: 'Peanut Cookies', category: 'Cookies', price: 136.00, cost: 75.00, unit: 'pack', shelf_life: 14, repurpose: 'Peanut Cookie Crumble', weight: 5 },
  { id: 'ls_k8', name: 'Spanish Lanay (Aluminum Tray)', category: 'Cookies', price: 127.00, cost: 70.00, unit: 'tray', shelf_life: 7, repurpose: 'Toasted Pastry Crumb Base', weight: 5 },
  { id: 'ls_k9', name: 'Binangkal (Packed)', category: 'Cookies', price: 132.00, cost: 72.00, unit: 'pack', shelf_life: 7, repurpose: 'Sesame Crumb Topping', weight: 6 },
  { id: 'ls_k10', name: 'Otap', category: 'Cookies', price: 133.33, cost: 72.00, unit: 'pack', shelf_life: 14, repurpose: 'Flaky Pastry Crumb Topping', weight: 6 },
  { id: 'ls_k11', name: 'Crispy Baked Patatas', category: 'Cookies', price: 140.00, cost: 77.00, unit: 'pack', shelf_life: 14, repurpose: 'Savory Baked Crumbs', weight: 5 },
  { id: 'ls_k12', name: 'Lengua de Gato', category: 'Cookies', price: 180.00, cost: 98.00, unit: 'pack', shelf_life: 14, repurpose: 'Butter Cookie Crust', weight: 5 },
  { id: 'ls_k13', name: 'Danish Butter Cookies', category: 'Cookies', price: 180.00, cost: 98.00, unit: 'pack', shelf_life: 21, repurpose: 'Butter Cookie Tart Base', weight: 4 },

  // Cakes & Mini Cakes (13)
  { id: 'ls_c1', name: 'Jelly Roll Yema (Slice)', category: 'Cakes', price: 26.67, cost: 15.00, unit: 'slice', shelf_life: 3, repurpose: 'Yema Cake Pops', weight: 8 },
  { id: 'ls_c2', name: 'Mini Yema Cake', category: 'Cakes', price: 265.33, cost: 148.00, unit: 'box', shelf_life: 5, repurpose: 'Yema Cake Pops', weight: 4 },
  { id: 'ls_c3', name: 'Confetti Cake (Mini)', category: 'Cakes', price: 300.00, cost: 168.00, unit: 'box', shelf_life: 5, repurpose: 'Confetti Cake Pops', weight: 4 },
  { id: 'ls_c4', name: 'Custard Cake (6x6)', category: 'Cakes', price: 313.33, cost: 175.00, unit: 'box', shelf_life: 4, repurpose: 'Custard Trifle Cups', weight: 4 },
  { id: 'ls_c5', name: 'Almond Temptation Cake (Mini)', category: 'Cakes', price: 326.67, cost: 182.00, unit: 'box', shelf_life: 5, repurpose: 'Almond Cake Truffles', weight: 3 },
  { id: 'ls_c6', name: 'Mochaholic (Whole)', category: 'Cakes', price: 532.00, cost: 298.00, unit: 'box', shelf_life: 5, repurpose: 'Mocha Truffle Cake Pops', weight: 2 },
  { id: 'ls_c7', name: 'Cookie Crunch Cake (Whole)', category: 'Cakes', price: 532.00, cost: 298.00, unit: 'box', shelf_life: 5, repurpose: 'Cookies & Cream Cake Jars', weight: 2 },
  { id: 'ls_c8', name: 'Almond Temptation Cake (Big)', category: 'Cakes', price: 532.00, cost: 298.00, unit: 'box', shelf_life: 5, repurpose: 'Almond Cake Truffles', weight: 2 },
  { id: 'ls_c9', name: 'Ube Purple Joy Cake (Whole)', category: 'Cakes', price: 533.35, cost: 299.00, unit: 'box', shelf_life: 5, repurpose: 'Ube Cake Pops', weight: 2 },
  { id: 'ls_c10', name: 'Ube Duo (Whole)', category: 'Cakes', price: 598.60, cost: 335.00, unit: 'box', shelf_life: 5, repurpose: 'Ube Cake Trifle Cups', weight: 2 },
  { id: 'ls_c11', name: 'Black Forest Cake (Whole)', category: 'Cakes', price: 599.00, cost: 335.00, unit: 'box', shelf_life: 5, repurpose: 'Chocolate Cherry Cake Pops', weight: 2 },
  { id: 'ls_c12', name: 'White Simplicity Cake (Whole)', category: 'Cakes', price: 600.00, cost: 336.00, unit: 'box', shelf_life: 5, repurpose: 'Vanilla Cake Pops', weight: 2 },
  { id: 'ls_c13', name: 'Ube Duo Dessert', category: 'Cakes', price: 665.33, cost: 372.00, unit: 'box', shelf_life: 4, repurpose: 'Ube Dessert Trifle Jars', weight: 2 }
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

function getLasangDateRange() {
  // October 15, 2026 to December 1, 2026 (48 calendar days)
  const dates = [];
  for (let d = 15; d <= 31; d++) {
    dates.push(`2026-10-${String(d).padStart(2, '0')}`);
  }
  for (let d = 1; d <= 30; d++) {
    dates.push(`2026-11-${String(d).padStart(2, '0')}`);
  }
  dates.push('2026-12-01');
  return dates;
}

async function runLasangSeeder(queryDb) {
  console.log('========================================================================');
  console.log('LASANG SEEDER: 43 ROSE BAKESHOP PRODUCTS (Oct 15 - Dec 1, 2026)');
  console.log('========================================================================');

  // 1. Resolve Lasang branch
  const brRes = await queryDb("SELECT id, name FROM bw_branches WHERE LOWER(name) LIKE '%lasang%' ORDER BY id ASC LIMIT 1");
  const lasang = brRes.rows && brRes.rows[0];
  if (!lasang) {
    throw new Error('No Lasang branch found in bw_branches.');
  }
  const branchId = parseInt(lasang.id);
  const branchName = lasang.name;
  console.log(`Target Branch: ${branchName} (ID: ${branchId})`);

  // 2. Resolve Lasang cashier & baker names
  let cashierName = 'Catalina Kato';
  let bakerName = 'Marco Reyes';
  try {
    const uRes = await queryDb("SELECT name, role FROM bw_users WHERE branch_id = $1", [branchId]);
    const cat = (uRes.rows || []).find(u => u.name && u.name.toLowerCase().includes('catalina'));
    const marco = (uRes.rows || []).find(u => u.role === 'production');
    if (cat && cat.name) cashierName = cat.name;
    if (marco && marco.name) bakerName = marco.name;
  } catch (e) {}

  // Helper batch insert
  async function batchInsert(table, columns, rows, chunkSize = 100) {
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

  // 3. Mark legacy generic demo products as Inactive so POS only shows authentic Rose Bakeshop menus
  // (Preserves referential integrity for any prior live transactions)
  try {
    await queryDb(
      "UPDATE bw_products SET status = 'Inactive' WHERE id IN ('p1','p2','p3','p4','p5','p6','p7','p8','p10','p_ube_lasang')"
    );
  } catch (e) {
    console.warn('Notice marking legacy demo products inactive:', e.message);
  }

  // 4. Upsert all 43 Rose Bakeshop Lasang products scoped to branch_id = branchId
  for (const p of LASANG_PRODUCTS) {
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
  console.log(`Upserted ${LASANG_PRODUCTS.length} Rose Bakeshop products for ${branchName} (ID: ${branchId}).`);

  // 5. Clean ONLY Lasang's historical seeded data up to 2026-12-01 (preserves Tibungco 1 AND live sales after Dec 1!)
  try {
    await queryDb("DELETE FROM bw_pos_transaction_items WHERE transaction_id IN (SELECT id FROM bw_pos_transactions WHERE branch_id = $1 AND date <= '2026-12-01')", [branchId]);
  } catch (e) {}
  await queryDb("DELETE FROM bw_pos_transactions WHERE branch_id = $1 AND date <= '2026-12-01'", [branchId]);
  await queryDb("DELETE FROM bw_sales WHERE branch_id = $1 AND date <= '2026-12-01'", [branchId]);
  await queryDb("DELETE FROM bw_production WHERE branch_id = $1 AND date <= '2026-12-01'", [branchId]);
  await queryDb("DELETE FROM bw_waste WHERE branch_id = $1 AND date <= '2026-12-01'", [branchId]);
  await queryDb("DELETE FROM bw_inventory WHERE branch_id = $1", [branchId]);
  try { await queryDb("DELETE FROM bw_inventory_batches WHERE branch_id = $1", [branchId]); } catch (e) {}
  try { await queryDb("DELETE FROM bw_inventory_movements WHERE branch_id = $1", [branchId]); } catch (e) {}
  try { await queryDb("DELETE FROM bw_repurpose_logs WHERE branch_id = $1", [branchId]); } catch (e) {}

  // Build weighted product picker pool
  const weightedPool = [];
  for (const p of LASANG_PRODUCTS) {
    for (let w = 0; w < p.weight; w++) weightedPool.push(p);
  }

  const dates = getLasangDateRange(); // 48 days: 2026-10-15 to 2026-12-01
  let totalTransactions = 0;
  let totalSalesLines = 0;
  let totalRevenue = 0;
  let totalWasteRecords = 0;
  let totalProductionRecords = 0;
  const dailySummary = [];

  for (let dayIdx = 0; dayIdx < dates.length; dayIdx++) {
    const dateStr = dates[dayIdx];
    const dateClean = dateStr.replace(/-/g, '');
    const dayObj = new Date(`${dateStr}T00:00:00+08:00`);
    const dow = dayObj.getDay(); // 0 Sun, 6 Sat
    const isWeekend = (dow === 0 || dow === 6);
    const dayRng = createRng(520000 + dayIdx * 6311 + branchId * 17);

    // Guaranteed at least 25 person sales every single day (and higher than Tibungco 1's 16-27/day):
    // Weekdays: 28 - 36 sales/day | Weekends: 38 - 47 sales/day
    const txCount = isWeekend
      ? (38 + Math.floor(dayRng() * 10))
      : (28 + Math.floor(dayRng() * 9));

    const dayTimes = generateDayTimes(dayIdx + 10, txCount);

    const prodMin = 12 + ((dayIdx * 7 + 5) % 30);
    const prodSec = (dayIdx * 19 + 3) % 60;
    const prodTimeStr = `05:${String(prodMin).padStart(2, '0')}:${String(prodSec).padStart(2, '0')}`;
    const expMin = 10 + ((dayIdx * 11 + 9) % 45);
    const expTimeStr = `18:${String(expMin).padStart(2, '0')}:00`;
    const wasteMin = 15 + ((dayIdx * 9 + 7) % 40);
    const wasteTimeStr = `19:${String(wasteMin).padStart(2, '0')}:00`;
    const movMin = 42 + ((dayIdx * 5 + 1) % 16);
    const movTimeStr = `20:${String(movMin).padStart(2, '0')}:00`;

    const dayTxBatch = [];
    const daySalesBatch = [];
    const daySoldByProduct = {};

    for (let txSeq = 1; txSeq <= txCount; txSeq++) {
      const rng = createRng((dayIdx + 1) * 300000 + branchId * 1000 + txSeq);
      const timeStr = dayTimes[txSeq - 1];
      const createdAt = `${dateStr} ${timeStr}`;
      const txNum = `POS-B${branchId}-${dateClean}-${String(txSeq).padStart(3, '0')}`;

      // 1 to 3 distinct items per customer purchase
      const numLines = rng() < 0.42 ? 1 : (rng() < 0.80 ? 2 : 3);
      const chosenIds = new Set();
      const selectedItems = [];
      let subtotal = 0;

      for (let l = 0; l < numLines; l++) {
        let p = weightedPool[Math.floor(rng() * weightedPool.length)];
        let tries = 0;
        while (chosenIds.has(p.id) && tries < 10) {
          p = weightedPool[Math.floor(rng() * weightedPool.length)];
          tries++;
        }
        if (chosenIds.has(p.id)) continue;
        chosenIds.add(p.id);

        let qty = 1;
        if (p.category === 'Bread' || p.category === 'Pastries') {
          qty = rng() < 0.50 ? 1 : (rng() < 0.85 ? 2 : 3);
        } else if (p.category === 'Cookies') {
          qty = rng() < 0.72 ? 1 : 2;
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
        daySalesBatch.push({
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
      totalRevenue += total;

      const payRoll = rng();
      let payMethod = 'Cash';
      let tender = total;
      let change = 0.00;
      if (payRoll > 0.68) {
        payMethod = 'GCash';
      } else if (payRoll > 0.55) {
        payMethod = 'Credit Card';
      } else {
        const bills = [50, 100, 200, 500, 1000];
        tender = bills.find(b => b >= total) || Math.ceil(total / 100) * 100;
        change = Math.round((tender - total) * 100) / 100;
      }

      dayTxBatch.push({
        transaction_number: txNum,
        branch_id: branchId,
        cashier: cashierName,
        subtotal,
        discount: 0.00,
        total,
        payment_amount: tender,
        change_amount: change,
        payment_method: payMethod,
        status: 'Completed',
        date: dateStr,
        created_at: createdAt,
        items: selectedItems
      });
    }

    // Insert POS transactions for this day
    await batchInsert('bw_pos_transactions', [
      'transaction_number', 'branch_id', 'cashier', 'subtotal', 'discount', 'total',
      'payment_amount', 'change_amount', 'payment_method', 'status', 'date', 'created_at'
    ], dayTxBatch);

    const insertedRes = await queryDb(
      "SELECT id, transaction_number FROM bw_pos_transactions WHERE date = $1 AND branch_id = $2",
      [dateStr, branchId]
    );
    const txIdMap = {};
    (insertedRes.rows || []).forEach(r => { txIdMap[r.transaction_number] = r.id; });

    const dayTxItems = [];
    for (const tx of dayTxBatch) {
      const realId = txIdMap[tx.transaction_number];
      if (!realId) continue;
      for (const item of tx.items) {
        dayTxItems.push({
          transaction_id: realId,
          product_id: item.product_id,
          quantity: item.qty,
          unit_price: item.price,
          subtotal: item.subtotal
        });
      }
    }
    if (dayTxItems.length > 0) {
      await batchInsert('bw_pos_transaction_items', ['transaction_id', 'product_id', 'quantity', 'unit_price', 'subtotal'], dayTxItems);
    }

    // Mirror to bw_sales
    if (daySalesBatch.length > 0) {
      await batchInsert('bw_sales', ['product_id', 'qty', 'price', 'date', 'cashier', 'branch_id', 'created_at'], daySalesBatch);
    }

    // Morning production runs for products sold on this day
    const dayProdBatch = [];
    const dayBatchRows = [];
    const dayMovements = [];
    const soldProductIds = Object.keys(daySoldByProduct);
    for (const pId of soldProductIds) {
      const p = LASANG_PRODUCTS.find(x => x.id === pId);
      if (!p) continue;
      const soldQty = daySoldByProduct[pId];
      const buffer = p.category === 'Cakes' ? 1 : (isWeekend ? 6 : 3);
      const bakeQty = Math.max(p.category === 'Cakes' ? 2 : 6, soldQty + buffer);
      const expStr = addDays(dateStr, p.shelf_life);

      dayProdBatch.push({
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

      dayBatchRows.push({
        batch_number: `BAT-B${branchId}-${pId}-${dateClean}`,
        product_id: pId,
        branch_id: branchId,
        quantity_produced: bakeQty,
        quantity_remaining: Math.max(0, bakeQty - soldQty),
        production_date: dateStr,
        expiry_date: expStr,
        production_time: prodTimeStr,
        expiry_time: expTimeStr,
        freshness_degradation: dayIdx < dates.length - 3 ? 100 : 20,
        status: dayIdx < dates.length - 3 ? 'Expired' : 'Fresh',
        food_safety_status: dayIdx < dates.length - 3 ? 'Unsafe' : 'Safe',
        created_at: `${dateStr} ${prodTimeStr}`
      });

      dayMovements.push({
        product_id: pId,
        branch_id: branchId,
        quantity: soldQty,
        movement_type: 'Out - Sale',
        notes: `Daily POS sales summary for ${dateStr} (Cashier: ${cashierName})`,
        created_at: `${dateStr} ${movTimeStr}`
      });
    }

    if (dayProdBatch.length > 0) {
      await batchInsert('bw_production', ['product_id', 'planned', 'actual', 'date', 'baker', 'status', 'code', 'branch_id', 'created_at'], dayProdBatch);
      totalProductionRecords += dayProdBatch.length;
    }
    if (dayBatchRows.length > 0) {
      try {
        await batchInsert('bw_inventory_batches', [
          'batch_number', 'product_id', 'branch_id', 'quantity_produced', 'quantity_remaining',
          'production_date', 'expiry_date', 'production_time', 'expiry_time', 'freshness_degradation', 'status', 'food_safety_status', 'created_at'
        ], dayBatchRows);
      } catch (e) {}
    }
    if (dayMovements.length > 0) {
      try {
        await batchInsert('bw_inventory_movements', ['product_id', 'branch_id', 'quantity', 'movement_type', 'notes', 'created_at'], dayMovements);
      } catch (e) {}
    }

    // Realistic small waste logs every 4th day
    if (dayIdx % 4 === 1) {
      const wastePool = [LASANG_PRODUCTS[0], LASANG_PRODUCTS[1], LASANG_PRODUCTS[4], LASANG_PRODUCTS[11], LASANG_PRODUCTS[12]];
      const wp = wastePool[dayIdx % wastePool.length];
      const wQty = 2 + (dayIdx % 2);
      await batchInsert('bw_waste', ['product_id', 'qty', 'cost', 'reason', 'date', 'branch_id', 'created_at'], [{
        product_id: wp.id,
        qty: wQty,
        cost: wp.cost,
        reason: dayIdx % 8 === 1 ? 'Unsold End-of-Day Spoilage' : 'Overbaked Batch Trimming / Display Scrap',
        date: dateStr,
        branch_id: branchId,
        created_at: `${dateStr} ${wasteTimeStr}`
      }]);
      totalWasteRecords++;
    }

    // Repurpose logs on 6 select days
    if (dayIdx % 8 === 4) {
      const rp = LASANG_PRODUCTS[dayIdx % 6];
      try {
        await batchInsert('bw_repurpose_logs', ['batch_id', 'product_id', 'product_name', 'quantity', 'target_recipe', 'branch_id', 'timestamp'], [{
          batch_id: `BAT-B${branchId}-${rp.id}-${dateClean}`,
          product_id: rp.id,
          product_name: rp.name,
          quantity: 6,
          target_recipe: rp.repurpose || 'Bread Crumbs',
          branch_id: branchId,
          timestamp: `${dateStr} 16:25:00`
        }]);
      } catch (e) {}
    }

    totalTransactions += txCount;
    totalSalesLines += daySalesBatch.length;
    dailySummary.push({ date: dateStr, txCount });
  }

  // 6. Seed active current inventory batches in bw_inventory for ALL 43 Lasang products
  const invRows = [];
  for (let i = 0; i < LASANG_PRODUCTS.length; i++) {
    const p = LASANG_PRODUCTS[i];
    const freshProdDate = (p.shelf_life <= 2) ? '2026-12-03' : '2026-12-02';
    const freshExpDate = addDays(freshProdDate, p.shelf_life);
    const baseStock = p.category === 'Cakes'
      ? (p.price >= 500 ? 6 : 10)
      : (p.category === 'Cookies' ? 20 : (p.category === 'Pastries' ? 28 : 35));

    invRows.push({
      product_id: p.id,
      stock_level: baseStock,
      production_date: freshProdDate,
      expiry_date: freshExpDate,
      branch_id: branchId,
      batch_id: `BAT-B${branchId}-${p.id}-${freshProdDate.replace(/-/g, '')}`,
      unit: p.unit,
      status: 'In Stock',
      production_time: '05:25:00',
      expiry_time: '19:00:00'
    });

    // Add near-expiry batches for first 5 breads so Shelf-Life & Repurposing alerts work immediately
    if (i < 5) {
      const nearProdDate = '2026-12-01';
      const nearExpDate = addDays(nearProdDate, p.shelf_life);
      invRows.push({
        product_id: p.id,
        stock_level: 7,
        production_date: nearProdDate,
        expiry_date: nearExpDate,
        branch_id: branchId,
        batch_id: `BAT-B${branchId}-${p.id}-${nearProdDate.replace(/-/g, '')}`,
        unit: p.unit,
        status: 'In Stock',
        production_time: '05:20:00',
        expiry_time: '18:30:00'
      });
    }
  }

  await batchInsert('bw_inventory', [
    'product_id', 'stock_level', 'production_date', 'expiry_date',
    'branch_id', 'batch_id', 'unit', 'status', 'production_time', 'expiry_time'
  ], invRows);

  console.log(`LASANG SEEDER COMPLETE: ${totalTransactions} transactions across ${dates.length} days (${totalSalesLines} line items, PHP ${totalRevenue.toFixed(2)}).`);

  return {
    success: true,
    branch: { id: branchId, name: branchName },
    cashier: cashierName,
    baker: bakerName,
    dateRange: '2026-10-15 to 2026-12-01',
    daysSeeded: dates.length,
    productsSeeded: LASANG_PRODUCTS.length,
    totalTransactions,
    minDailySales: Math.min(...dailySummary.map(d => d.txCount)),
    maxDailySales: Math.max(...dailySummary.map(d => d.txCount)),
    totalSalesLines,
    totalRevenue: Math.round(totalRevenue * 100) / 100,
    totalProductionRecords,
    totalWasteRecords,
    activeInventoryBatches: invRows.length
  };
}

module.exports = { runLasangSeeder, LASANG_PRODUCTS };
