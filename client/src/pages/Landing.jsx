import { Link } from 'react-router-dom'
import axios from 'axios'
import { useEffect, useState } from 'react'

export default function Landing(){
  const [featured, setFeatured] = useState([])

  useEffect(() => {
    (async () => {
      try {
        const { data } = await axios.get('/api/menu')
        setFeatured(data.filter(x => x.available !== false).slice(0, 6))
      } catch {}
    })()
  }, [])

  return (
    <div>
      {/* Hero */}
      <section className="relative min-h-[70vh] grid place-items-center overflow-hidden">
        <img
          className="absolute inset-0 w-full h-full object-cover"
          src="https://images.unsplash.com/photo-1540189549336-e6e99c3679fe?q=80&w=1600&auto=format&fit=crop"
          alt="Restaurant hero"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="relative z-10 text-center text-white px-4 max-w-3xl">
          <h1 className="text-4xl md:text-6xl font-bold">Authentic South Indian Delights</h1>
          <p className="mt-3 text-lg md:text-xl text-white/90">Fresh Idly, crispy Dosa, and rich Coffee—served fast with love.</p>
          <div className="mt-6 flex items-center justify-center gap-3">
            <Link to="/pos" className="px-5 py-3 rounded bg-white text-gray-900 font-medium">Order Now</Link>
            <a href="#menu" className="px-5 py-3 rounded border border-white/70">View Menu</a>
          </div>
        </div>
      </section>

      {/* Featured Menu */}
      <section id="menu" className="max-w-6xl mx-auto px-4 py-10">
        <div className="flex items-end justify-between">
          <h2 className="text-2xl font-semibold">Popular Dishes</h2>
          <Link to="/pos" className="text-sm text-gray-600 hover:text-gray-900">See all →</Link>
        </div>
        <div className="mt-4 grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
          {featured.map(m => (
            <div key={m._id} className="bg-white rounded-lg shadow-sm overflow-hidden">
              <img src={m.imageUrl} alt={m.name} className="w-full h-28 object-cover" />
              <div className="p-3">
                <div className="font-medium leading-tight">{m.name}</div>
                <div className="text-gray-600">₹ {m.price}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* About */}
      <section className="bg-white">
        <div className="max-w-6xl mx-auto px-4 py-12 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <h3 className="text-2xl font-semibold">Our Story</h3>
            <p className="mt-2 text-gray-600">From classic Idly to flavorful Pazhampori, we bring homely taste with speedy service. Enjoy breakfast, snacks, and coffee any time of the day.</p>
            <ul className="mt-4 space-y-2 text-gray-700 list-disc list-inside">
              <li>Fresh ingredients daily</li>
              <li>Hygienic kitchen</li>
              <li>Quick service dine-in and takeaway</li>
            </ul>
          </div>
          <img className="w-full rounded-lg shadow-md" src="" alt />
        </div>
      </section>

      {/* Contact */}
      <section className="max-w-6xl mx-auto px-4 py-12">
        <div className="grid md:grid-cols-3 gap-6">
          <div className="bg-white p-5 rounded-lg shadow-sm">
            <h4 className="font-semibold">Visit Us</h4>
            <p className="text-gray-600">123 Food Street, Kochi, Kerala</p>
          </div>
          <div className="bg-white p-5 rounded-lg shadow-sm">
            <h4 className="font-semibold">Hours</h4>
            <p className="text-gray-600">Mon-Sun: 7:00 AM - 10:00 PM</p>
          </div>
          <div className="bg-white p-5 rounded-lg shadow-sm">
            <h4 className="font-semibold">Contact</h4>
            <p className="text-gray-600">+91 98765 43210</p>
          </div>
        </div>
      </section>
    </div>
  )
}
