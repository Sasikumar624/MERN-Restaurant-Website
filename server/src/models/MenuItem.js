import mongoose from 'mongoose';

const MenuItemSchema = new mongoose.Schema({
  name: { type: String, required: true, unique: true },
  price: { type: Number, required: true },
  imageUrl: { type: String },
  category: { type: String, default: 'Food' },
  available: { type: Boolean, default: true }
}, { timestamps: true });

export default mongoose.model('MenuItem', MenuItemSchema);
