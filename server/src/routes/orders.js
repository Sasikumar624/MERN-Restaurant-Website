import { Router } from 'express';
import Order from '../models/Order.js';
import MenuItem from '../models/MenuItem.js';

const router = Router();

router.post('/', async (req, res) => {
  try {
    const { items } = req.body; // [{id, qty} or {name, price, qty}]
    if (!Array.isArray(items) || items.length === 0) return res.status(400).json({ error: 'No items' });

    const hydrated = [];
    for (const it of items) {
      if (it.id) {
        const mi = await MenuItem.findById(it.id);
        if (!mi) continue;
        hydrated.push({ menuItem: mi._id, name: mi.name, price: mi.price, qty: it.qty, subtotal: mi.price * it.qty });
      } else {
        hydrated.push({ name: it.name, price: it.price, qty: it.qty, subtotal: it.price * it.qty });
      }
    }

    const total = hydrated.reduce((s, x) => s + x.subtotal, 0);
    const order = await Order.create({ items: hydrated, total, status: 'paid' });
    res.status(201).json(order);
  } catch (e) {
    res.status(400).json({ error: e.message });
  }
});

router.get('/:id', async (req, res) => {
  const order = await Order.findById(req.params.id);
  if (!order) return res.status(404).json({ error: 'Not found' });
  res.json(order);
});

export default router;
