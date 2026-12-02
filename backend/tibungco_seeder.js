/**
 * ROSE BAKESHOP x BAKEWISE - TIBUNGCO BRANCH SEEDER
 * Target Branch: Tibungco 1 (dynamically resolved via bw_branches)
 * Coverage: November 3, 2026 to December 1, 2026 (29 calendar days)
 * Volume: 16 to 28 completed POS transactions per day (at least 15/day, lower than Lasang's 250/day)
 * Catalog: 36 Rose Bakeshop products across Bread, Pastries, Cakes, and Cookies
 */

const { generateDayTimes } = require('./auto_seeder');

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
  // November 3, 2026 to December 1, 2026 (29 calendar days)
  const dates = [];
  for (let d = 3; d <= 30; d++) {
    dates.push(`2026-11-${String(d).padStart(2, '0')}`);
  }
  dates.push('2026-12-01');
  return dates;
}

async function runTibungcoSeeder(queryDb) {
  console.log('========================================================================');
  console.log('TIBUNGCO SEEDER: 36 ROSE BAKESHOP PRODUCTS (Nov 3 - Dec 1, 2026)');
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
  let cashierName = 'Ruby';
  let bakerName = 'Tibungco Baking Specialist';
  try {
    const uRes = await queryDb("SELECT name, role FROM bw_users WHERE branch_id = $1", [branchId]);
    const salesUser = (uRes.rows || []).find(u => u.role === 'sales');
    const prodUser = (uRes.rows || []).find(u => u.role === 'production');
    if (salesUser && salesUser.name) cashierName = salesUser.name;
    if (prodUser && prodUser.name) bakerName = prodUser.name;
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

  // 4. Clean ONLY previous Tibungco seeded data (never touches Lasang or other branches!)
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

  // Build weighted product picker pool
  const weightedPool = [];
  for (const p of TIBUNGCO_PRODUCTS) {
    for (let w = 0; w < p.weight; w++) weightedPool.push(p);
  }

  const dates = getDateRange(); // 29 days: 2026-11-03 to 2026-12-01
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
    const dayRng = createRng(910000 + dayIdx * 7919 + branchId * 31);

    // Lower daily sales than Lasang (250/day), guaranteed at least 15 daily sales:
    // Weekdays: 16 - 21 sales/day | Weekends: 22 - 27 sales/day
    const txCount = isWeekend
      ? (22 + Math.floor(dayRng() * 6))
      : (16 + Math.floor(dayRng() * 6));

    const dayTimes = generateDayTimes(dayIdx + 40, txCount);

    const prodMin = 15 + ((dayIdx * 7 + 9) % 30);
    const prodSec = (dayIdx * 17 + 11) % 60;
    const prodTimeStr = `05:${String(prodMin).padStart(2, '0')}:${String(prodSec).padStart(2, '0')}`;
    const expMin = 15 + ((dayIdx * 13 + 7) % 40);
    const expTimeStr = `18:${String(expMin).padStart(2, '0')}:00`;
    const wasteMin = 20 + ((dayIdx * 9 + 5) % 35);
    const wasteTimeStr = `19:${String(wasteMin).padStart(2, '0')}:00`;
    const movMin = 40 + ((dayIdx * 5 + 3) % 18);
    const movTimeStr = `20:${String(movMin).padStart(2, '0')}:00`;

    const dayTxBatch = [];
    const daySalesBatch = [];
    const daySoldByProduct = {};

    for (let txSeq = 1; txSeq <= txCount; txSeq++) {
      const rng = createRng((dayIdx + 1) * 200000 + branchId * 1000 + txSeq);
      const timeStr = dayTimes[txSeq - 1];
      const createdAt = `${dateStr} ${timeStr}`;
      const txNum = `POS-B${branchId}-${dateClean}-${String(txSeq).padStart(3, '0')}`;

      // 1 to 2 distinct products per transaction (smaller basket than Lasang)
      const numLines = rng() < 0.55 ? 1 : (rng() < 0.88 ? 2 : 3);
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

        // Quantity: Cakes always 1, Cookies 1-2, Bread/Pastries 1-2 (occasionally 3)
        let qty = 1;
        if (p.category === 'Bread' || p.category === 'Pastries') {
          qty = rng() < 0.60 ? 1 : (rng() < 0.90 ? 2 : 3);
        } else if (p.category === 'Cookies') {
          qty = rng() < 0.78 ? 1 : 2;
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
      if (payRoll > 0.72) {
        payMethod = 'GCash';
      } else if (payRoll > 0.60) {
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
      const p = TIBUNGCO_PRODUCTS.find(x => x.id === pId);
      if (!p) continue;
      const soldQty = daySoldByProduct[pId];
      const buffer = p.category === 'Cakes' ? 1 : (isWeekend ? 4 : 2);
      const bakeQty = Math.max(p.category === 'Cakes' ? 2 : 5, soldQty + buffer);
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
        freshness_degradation: dayIdx < dates.length - 3 ? 100 : 25,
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

    // Small realistic waste logs every 4th day
    if (dayIdx % 4 === 2) {
      const wastePool = [TIBUNGCO_PRODUCTS[0], TIBUNGCO_PRODUCTS[1], TIBUNGCO_PRODUCTS[4], TIBUNGCO_PRODUCTS[9], TIBUNGCO_PRODUCTS[10]];
      const wp = wastePool[dayIdx % wastePool.length];
      const wQty = 1 + (dayIdx % 2);
      await batchInsert('bw_waste', ['product_id', 'qty', 'cost', 'reason', 'date', 'branch_id', 'created_at'], [{
        product_id: wp.id,
        qty: wQty,
        cost: wp.cost,
        reason: dayIdx % 8 === 2 ? 'Unsold End-of-Day Spoilage' : 'Overbaked / Display Trimming',
        date: dateStr,
        branch_id: branchId,
        created_at: `${dateStr} ${wasteTimeStr}`
      }]);
      totalWasteRecords++;
    }

    // Repurpose logs on 4 select days
    if (dayIdx === 5 || dayIdx === 12 || dayIdx === 19 || dayIdx === 26) {
      const rp = TIBUNGCO_PRODUCTS[dayIdx % 5];
      try {
        await batchInsert('bw_repurpose_logs', ['batch_id', 'product_id', 'product_name', 'quantity', 'target_recipe', 'branch_id', 'timestamp'], [{
          batch_id: `BAT-B${branchId}-${rp.id}-${dateClean}`,
          product_id: rp.id,
          product_name: rp.name,
          quantity: 4,
          target_recipe: rp.repurpose || 'Bread Crumbs',
          branch_id: branchId,
          timestamp: `${dateStr} 16:30:00`
        }]);
      } catch (e) {}
    }

    totalTransactions += txCount;
    totalSalesLines += daySalesBatch.length;
    dailySummary.push({ date: dateStr, txCount });
  }

  // 5. Seed active current inventory batches in bw_inventory for ALL 36 Tibungco products
  // Include fresh current stock (Dec 2 - Dec 3) + a few near-expiry batches (Dec 1) for Shelf-Life & Repurposing alerts
  const invRows = [];
  for (let i = 0; i < TIBUNGCO_PRODUCTS.length; i++) {
    const p = TIBUNGCO_PRODUCTS[i];
    // Current fresh batch produced 2026-12-02 or 2026-12-03
    const freshProdDate = (p.shelf_life <= 2) ? '2026-12-03' : '2026-12-02';
    const freshExpDate = addDays(freshProdDate, p.shelf_life);
    const baseStock = p.category === 'Cakes'
      ? (p.price >= 500 ? 4 : 6)
      : (p.category === 'Cookies' ? 14 : (p.category === 'Pastries' ? 18 : 22));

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

    // Add a near-expiry batch for first 4 breads/pastries so Shelf-Life & Repurposing alerts work immediately
    if (i < 4) {
      const nearProdDate = '2026-12-01';
      const nearExpDate = addDays(nearProdDate, p.shelf_life); // 2026-12-03 or 2026-12-04
      invRows.push({
        product_id: p.id,
        stock_level: 5,
        production_date: nearProdDate,
        expiry_date: nearExpDate,
        branch_id: branchId,
        batch_id: `BAT-B${branchId}-${p.id}-${nearProdDate.replace(/-/g, '')}`,
        unit: p.unit,
        status: 'In Stock',
        production_time: '05:25:00',
        expiry_time: '18:30:00'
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
    dateRange: '2026-11-03 to 2026-12-01',
    daysSeeded: dates.length,
    productsSeeded: TIBUNGCO_PRODUCTS.length,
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

module.exports = { runTibungcoSeeder, TIBUNGCO_PRODUCTS };
