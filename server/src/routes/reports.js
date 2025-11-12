import { Router } from 'express';
import Order from '../models/Order.js';

const router = Router();

router.get('/monthly', async (req, res) => {
  const { month } = req.query; // YYYY-MM
  if (!month) return res.status(400).json({ error: 'month=YYYY-MM required' });
  const start = new Date(month + '-01T00:00:00.000Z');
  const end = new Date(start);
  end.setMonth(end.getMonth() + 1);

  const orders = await Order.find({ paidAt: { $gte: start, $lt: end }, status: 'paid' });
  const total = orders.reduce((s, o) => s + o.total, 0);
  const count = orders.length;

  const itemMap = {};
  for (const o of orders) {
    for (const it of o.items) {
      itemMap[it.name] = itemMap[it.name] || { qty: 0, revenue: 0 };
      itemMap[it.name].qty += it.qty;
      itemMap[it.name].revenue += it.subtotal;
    }
  }

  res.json({ month, total, count, items: itemMap });
});

export default router;
