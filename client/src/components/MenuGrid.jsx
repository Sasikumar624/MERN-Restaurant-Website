import axios from 'axios'
import { useEffect, useMemo, useState } from 'react'
import { useCart } from '../store'
import toast from 'react-hot-toast'

export default function MenuGrid(){
  const [menu, setMenu] = useState([])
  const [loading, setLoading] = useState(true)
  const [q, setQ] = useState('')
  const add = useCart(s => s.add)

  useEffect(() => { (async () => {
    try {
      setLoading(true)
      const { data } = await axios.get('/api/menu')
      setMenu(data.filter(x => x.available !== false))
    } finally {
      setLoading(false)
    }
  })() }, [])

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase()
    if (!term) return menu
    return menu.filter(m => m.name.toLowerCase().includes(term))
  }, [q, menu])

  return (
    <div className="space-y-3">
      <div className="flex items-center gap-2">
        <input value={q} onChange={e=>setQ(e.target.value)} placeholder="Search items..." className="w-full px-3 py-2 border rounded" />
      </div>
      <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3">
        {loading && Array.from({length:8}).map((_,i)=>(
          <div key={i} className="border rounded-lg bg-white shadow-sm animate-pulse">
            <div className="w-full h-32 bg-gray-200" />
            <div className="p-3">
              <div className="h-4 bg-gray-200 rounded w-2/3 mb-2"></div>
              <div className="h-4 bg-gray-200 rounded w-1/3"></div>
            </div>
          </div>
        ))}
        {!loading && filtered.length === 0 && (
          <div className="col-span-full text-center text-gray-500">No items found</div>
        )}
        {!loading && filtered.map(m => (
          <div className="border rounded-lg overflow-hidden bg-white shadow-sm flex flex-col" key={m._id}>
            <img className="w-full h-32 object-cover" src={m.imageUrl || '/placeholder.svg'} alt={m.name} onError={(e)=>{ e.currentTarget.src='/placeholder.svg'; e.currentTarget.onerror=null }} />
            <div className="p-3 flex items-center justify-between">
              <div>
                <div className="font-semibold">{m.name}</div>
                <div className="text-gray-600">₹ {m.price}</div>
              </div>
              <button className="px-3 py-2 rounded bg-gray-900 text-white" onClick={() => { add({ id: m._id, name: m.name, price: m.price, imageUrl: m.imageUrl }); toast.success(`${m.name} added`) }}>Add</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}
