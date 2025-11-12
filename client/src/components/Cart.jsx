import axios from 'axios'
import { useRef, useState } from 'react'
import { useCart } from '../store'
import { QRCodeSVG as QRCode } from 'qrcode.react'
import { useReactToPrint } from 'react-to-print'
import toast from 'react-hot-toast'

export default function Cart(){
  const { items, inc, dec, clear, total } = useCart()
  const [order, setOrder] = useState(null)
  const [showQR, setShowQR] = useState(false)
  const [note, setNote] = useState('')
  const receiptRef = useRef(null)
  const handlePrint = useReactToPrint({ content: () => receiptRef.current })

  const payNow = async () => {
    setShowQR(true)
    const payload = { items: items.map(i => ({ id: i.id, qty: i.qty })) }
    const { data } = await axios.post('/api/orders', payload)
    setOrder(data)
    toast.success('Order saved. Proceed to pay via QR')
  }

  const clearCart = () => { clear(); setOrder(null); setShowQR(false); toast('Cart cleared') }

  const upi = 'upi://pay?pa=merchant@upi&pn=Restaurant&am=' + total() + '&cu=INR&tn=Order%20Payment'

  return (
    <div className="border rounded-lg p-4 bg-white shadow-sm">
      {/* Header */}
      <div className="flex items-center justify-between mb-2">
        <h3 className="text-lg font-semibold">Current Order</h3>
        <div className="text-sm text-gray-500">{items.length} item{items.length!==1?'s':''}</div>
      </div>

      {/* Items */}
      <div className="max-h-80 overflow-auto divide-y">
        {items.map(i => (
          <div key={i.id} className="py-3 grid grid-cols-12 items-center gap-3">
            <div className="col-span-6 flex items-center gap-3">
              {i.imageUrl && <img src={i.imageUrl} alt="" className="w-12 h-12 object-cover rounded" onError={(e)=>{ e.currentTarget.src='/placeholder.svg'; e.currentTarget.onerror=null }} />}
              <div>
                <div className="font-medium leading-tight">{i.name}</div>
                <div className="text-xs text-gray-500">₹{i.price} each</div>
              </div>
            </div>
            <div className="col-span-3 flex items-center justify-center gap-2">
              <button className="w-8 h-8 border rounded" onClick={() => dec(i.id)}>-</button>
              <div className="w-8 text-center">{i.qty}</div>
              <button className="w-8 h-8 border rounded" onClick={() => inc(i.id)}>+</button>
            </div>
            <div className="col-span-2 text-right font-medium">₹{i.subtotal}</div>
            <div className="col-span-1 text-right">
              <button className="px-2 py-1 text-red-600" onClick={() => useCart.getState().remove(i.id)}>×</button>
            </div>
          </div>
        ))}
        {items.length === 0 && (
          <div className="py-6 text-center text-gray-500">No items yet. Add from the menu.</div>
        )}
      </div>

      {/* Note */}
      <div className="mt-3">
        <textarea value={note} onChange={e=>setNote(e.target.value)} placeholder="Order note (optional)" className="w-full px-3 py-2 border rounded text-sm" rows={2} />
      </div>

      {/* Summary & Actions */}
      <div className="mt-3 border-t pt-3 flex items-center justify-between">
        <div className="text-base font-semibold">Total: ₹{total()}</div>
        <div className="flex gap-2">
          <button className="px-3 py-2 rounded border" onClick={handlePrint} disabled={!order}>Print</button>
          <button className="px-3 py-2 rounded bg-red-600 text-white" onClick={clearCart} disabled={!items.length}>Clear</button>
          <button className="px-4 py-2 rounded bg-gray-900 text-white disabled:opacity-50" onClick={payNow} disabled={!items.length}>Pay Now</button>
        </div>
      </div>

      {/* QR Section */}
      {showQR && (
        <div className="mt-4">
          <h4 className="font-medium mb-2">Scan to Pay</h4>
          <QRCode value={upi} size={160} includeMargin={true} />
          {order && <div className="text-sm text-gray-600 mt-2">Order #{order._id.slice(-6)} saved</div>}
        </div>
      )}

      {/* Hidden printable receipt */}
      <div className="absolute -left-[9999px]">
        <div ref={receiptRef} className="p-4">
          <h3 className="text-lg font-semibold">Restaurant Bill</h3>
          <div className="text-sm text-gray-600">{new Date().toLocaleString()}</div>
          <hr className="my-2"/>
          <table className="w-full text-sm">
            <thead><tr className="text-left"><th>Item</th><th>Qty</th><th>Price</th><th>Subtotal</th></tr></thead>
            <tbody>
              {items.map(i => (
                <tr key={i.id}><td>{i.name}</td><td>{i.qty}</td><td>₹{i.price}</td><td>₹{i.subtotal}</td></tr>
              ))}
            </tbody>
          </table>
          <h4 className="mt-2 font-semibold">Total: ₹{total()}</h4>
          {order && <div className="text-xs">Order ID: {order._id}</div>}
          {note && <div className="text-xs mt-1">Note: {note}</div>}
        </div>
      </div>
    </div>
  )
}
