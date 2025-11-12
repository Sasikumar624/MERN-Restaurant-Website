import axios from 'axios'
import { useEffect, useState } from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend)

export default function Reports(){
  const [month, setMonth] = useState(new Date().toISOString().slice(0,7))
  const [data, setData] = useState(null)

  const load = async () => {
    const { data } = await axios.get('/api/reports/monthly', { params: { month } })
    setData(data)
  }

  useEffect(() => { load() }, [])

  return (
    <div className="p-4 border rounded-lg bg-white shadow-sm">
      <h3 className="text-lg font-semibold mb-3">Monthly Sales Report</h3>
      <div className="flex items-center gap-2">
        <input className="px-3 py-2 border rounded" type="month" value={month} onChange={e=>setMonth(e.target.value)} />
        <button className="px-3 py-2 rounded border" onClick={load}>Load</button>
      </div>
      {data && (
        <div className="mt-4">
          <div><strong>Month:</strong> {data.month}</div>
          <div><strong>Orders:</strong> {data.count}</div>
          <div><strong>Total Revenue:</strong> ₹{data.total}</div>
          {/* Charts */}
          <div className="grid md:grid-cols-2 gap-6 mt-4">
            <div className="bg-white border rounded p-3">
              <h4 className="font-medium mb-2">Items Sold (Qty)</h4>
              <Bar
                data={{
                  labels: Object.keys(data.items),
                  datasets: [{
                    label: 'Qty',
                    data: Object.values(data.items).map(v=>v.qty),
                    backgroundColor: 'rgba(59, 130, 246, 0.6)'
                  }]
                }}
                options={{ responsive: true, plugins: { legend: { position: 'top' } } }}
              />
            </div>
            <div className="bg-white border rounded p-3">
              <h4 className="font-medium mb-2">Revenue by Item (₹)</h4>
              <Bar
                data={{
                  labels: Object.keys(data.items),
                  datasets: [{
                    label: 'Revenue',
                    data: Object.values(data.items).map(v=>v.revenue),
                    backgroundColor: 'rgba(16, 185, 129, 0.6)'
                  }]
                }}
                options={{ responsive: true, plugins: { legend: { position: 'top' } } }}
              />
            </div>
          </div>
          {/* Table */}
          <div className="overflow-x-auto mt-4">
            <table className="w-full text-left text-sm">
              <thead className="text-gray-600"><tr><th>Item</th><th>Qty</th><th>Revenue</th></tr></thead>
              <tbody className="divide-y">
                {Object.entries(data.items).map(([name, v]) => (
                  <tr key={name}><td className="py-2">{name}</td><td>{v.qty}</td><td>₹{v.revenue}</td></tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      )}
    </div>
  )
}
