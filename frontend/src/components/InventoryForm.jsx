export default function InventoryForm() {
  return (
    <div className="grid grid-cols-2 gap-4">
      <div>
        <label className="block text-sm font-medium text-gray-700">Current Stock</label>
        <input type="number" className="w-full border rounded-lg px-3 py-2" placeholder="0" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Low Stock Alert</label>
        <input type="number" className="w-full border rounded-lg px-3 py-2" placeholder="5" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Reorder Level</label>
        <input type="number" className="w-full border rounded-lg px-3 py-2" placeholder="10" />
      </div>
      <div>
        <label className="block text-sm font-medium text-gray-700">Max Stock</label>
        <input type="number" className="w-full border rounded-lg px-3 py-2" placeholder="100" />
      </div>
      <div className="col-span-2 flex items-center space-x-2">
        <input type="checkbox" id="track" className="text-pink-500" />
        <label htmlFor="track" className="text-gray-700 text-sm">Track inventory for this product</label>
      </div>
    </div>
  );
}
