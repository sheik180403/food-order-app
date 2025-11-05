import { Search } from 'lucide-react'
import React from 'react'

function SearchBar() {
  return (
    <div className="relative w-full md:w-1/2">
          <Search className="absolute left-3 top-2.5 text-gray-400" size={18} />
          <input
            type="text"
            placeholder="Search products, SKU, or categories..."
            className="w-full pl-10 pr-4 py-2 rounded-xl border border-gray-300 focus:ring-2 focus:ring-orange-400"
          />
        </div>
  )
}

export default SearchBar
