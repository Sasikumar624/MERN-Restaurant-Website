import MenuGrid from '../components/MenuGrid'
import Cart from '../components/Cart'

export default function POS(){
  return (
    <div className="p-4 max-w-7xl mx-auto">
      <div className="flex items-center justify-between mb-3">
        <h1 className="text-xl font-semibold">Take Orders</h1>
        <div className="text-sm text-gray-500">Build order by tapping items; pay with QR</div>
      </div>
      <div className="grid md:grid-cols-[2fr_1fr] grid-cols-1 gap-4">
        <section>
          <MenuGrid />
        </section>
        <aside className="md:sticky md:top-20 self-start">
          <Cart />
        </aside>
      </div>
    </div>
  )
}
