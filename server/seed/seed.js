import dotenv from 'dotenv';
import { connectDB } from '../src/config/db.js';
import MenuItem from '../src/models/MenuItem.js';

dotenv.config();

const items = [
  { name: 'Idly', price: 30, imageUrl: 'https://images.unsplash.com/photo-1604908176997-43162b55f62b?q=80&w=800&auto=format&fit=crop' },
  { name: 'Puttu', price: 50, imageUrl: 'https://images.unsplash.com/photo-1588168317538-c7a93c12b66b?q=80&w=800&auto=format&fit=crop' },
  { name: 'Poori', price: 45, imageUrl: 'https://images.unsplash.com/photo-1625945197580-9e95397b7898?q=80&w=800&auto=format&fit=crop' },
  { name: 'Coffee', price: 25, imageUrl: 'https://images.unsplash.com/photo-1504754524776-8f4f37790ca0?q=80&w=800&auto=format&fit=crop' },
  { name: 'Dosa', price: 60, imageUrl: 'https://images.unsplash.com/photo-1596791062791-088f1b6a5e5e?q=80&w=800&auto=format&fit=crop' },
  { name: 'Vada', price: 20, imageUrl: 'https://images.unsplash.com/photo-1564325724739-bae0bd08762b?q=80&w=800&auto=format&fit=crop' },
  { name: 'Pazhampori', price: 35, imageUrl: 'https://images.unsplash.com/photo-1563729784474-d77dbb933a9f?q=80&w=800&auto=format&fit=crop' }
];

(async () => {
  try {
    await connectDB();
    await MenuItem.deleteMany({});
    await MenuItem.insertMany(items);
    console.log('Seeded menu items');
    process.exit(0);
  } catch (e) {
    console.error(e);
    process.exit(1);
  }
})();
