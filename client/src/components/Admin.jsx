import axios from 'axios'
import { useEffect, useState } from 'react'

export default function Admin(){
  const [items, setItems] = useState([])
  const [form, setForm] = useState({ name: '', price: '', imageUrl: '', available: true })
  const [edit, setEdit] = useState({}) // id -> {name, price, imageUrl, available}

  const load = async () => {
    const { data } = await axios.get('/api/menu')
    setItems(data)
    const next = {}
    for (const i of data) next[i._id] = { name: i.name, price: i.price, imageUrl: i.imageUrl || '', available: !!i.available }
    setEdit(next)
  }
  useEffect(() => { load() }, [])

  const save = async (e) => {
    e.preventDefault()
    if (!form.name || !form.price) return
    await axios.post('/api/menu', { ...form, price: Number(form.price) })
    setForm({ name: '', price: '', imageUrl: '', available: true })
    load()
  }

  const update = async (id, patch) => { await axios.put(`/api/menu/${id}`, patch); load() }
  const remove = async (id) => { await axios.delete(`/api/menu/${id}`); load() }

  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm">
      <h3 className="text-lg font-semibold mb-3">Manage Menu</h3>
      <form onSubmit={save} className="grid md:grid-cols-2 gap-3">
        <input className="px-3 py-2 border rounded" placeholder="Name" value={form.name} onChange={e=>setForm({...form,name:e.target.value})} />
        <input className="px-3 py-2 border rounded" placeholder="Price" type="number" value={form.price} onChange={e=>setForm({...form,price:e.target.value})} />
        <input className="px-3 py-2 border rounded md:col-span-2" placeholder="Image URL" value={form.imageUrl} onChange={e=>setForm({...form,imageUrl:e.target.value})} />
        <div className="flex items-center gap-2">
          <input id="avail" type="checkbox" checked={form.available} onChange={e=>setForm({...form,available:e.target.checked})} />
          <label htmlFor="avail">Available</label>
        </div>
        <div>
          <button className="px-4 py-2 rounded bg-gray-900 text-white" type="submit">Add Item</button>
        </div>
      </form>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead className="text-gray-600"><tr><th className="py-2">Image</th><th>Name</th><th>Price</th><th>Image URL</th><th>Available</th><th>Actions</th></tr></thead>
          <tbody className="divide-y">
            {items.map(i => (
              <tr key={i._id}>
                <td className="py-2">
                  <img src={edit[i._id]?.imageUrl || '/placeholder.svg'} onError={(e)=>{ e.currentTarget.src='/placeholder.svg'; e.currentTarget.onerror=null }} alt="" className="w-14 h-10 object-cover rounded" />
                </td>
                <td>
                  <input className="px-2 py-1 border rounded w-40" value={edit[i._id]?.name || ''} onChange={e=>setEdit(prev=>({...prev, [i._id]:{...prev[i._id], name:e.target.value}}))} />
                </td>
                <td>
                  <input className="px-2 py-1 border rounded w-24" type="number" value={edit[i._id]?.price ?? ''} onChange={e=>setEdit(prev=>({...prev, [i._id]:{...prev[i._id], price:Number(e.target.value)}}))} />
                </td>
                <td>
                  <input className="px-2 py-1 border rounded w-64" value={edit[i._id]?.imageUrl || ''} onChange={e=>setEdit(prev=>({...prev, [i._id]:{...prev[i._id], imageUrl:e.target.value}}))} />
                </td>
                <td>
                  <input type="checkbox" checked={!!edit[i._id]?.available} onChange={e=>setEdit(prev=>({...prev, [i._id]:{...prev[i._id], available:e.target.checked}}))} />
                </td>
                <td className="space-x-2">
                  <button className="px-2 py-1 border rounded" onClick={()=>update(i._id, edit[i._id])}>Update</button>
                  <button className="px-2 py-1 rounded bg-red-600 text-white" onClick={()=>remove(i._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  )
}
