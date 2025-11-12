import mongoose from 'mongoose';

const OrderItemSchema = new mongoose.Schema({
  menuItem: { type: mongoose.Schema.Types.ObjectId, ref: 'MenuItem' },
  name: String,
  price: Number,
  qty: Number,
  subtotal: Number
}, { _id: false });

const OrderSchema = new mongoose.Schema({
  items: [OrderItemSchema],
  total: { type: Number, required: true },
  status: { type: String, enum: ['pending', 'paid', 'cancelled'], default: 'paid' },
  paymentMethod: { type: String, default: 'QR' },
  paidAt: { type: Date, default: Date.now }
}, { timestamps: true });

export default mongoose.model('Order', OrderSchema);
