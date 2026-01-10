import React, { useState, useMemo } from 'react'
import { useNavigate } from 'react-router-dom'
import mainImage from '../assets/images/download.jpg'

function PLP() {
  const navigate = useNavigate()
  
  // Test products data
  const [allProducts] = useState([
    {
      id: 1,
      title: 'Premium Wireless Headphones',
      price: 199.99,
      originalPrice: 249.99,
      image: mainImage,
      category: 'Electronics',
      rating: 4.5,
      reviewsCount: 128,
      stock: 15,
      description: 'High-quality wireless headphones with noise cancellation'
    },
    {
      id: 2,
      title: 'Smartphone Stand',
      price: 29.99,
      originalPrice: 39.99,
      image: mainImage,
      category: 'Accessories',
      rating: 4,
      reviewsCount: 45,
      stock: 50,
      description: 'Adjustable smartphone stand for desk'
    },
    {
      id: 3,
      title: 'USB-C Charging Cable',
      price: 19.99,
      originalPrice: 24.99,
      image: mainImage,
      category: 'Cables',
      rating: 4.8,
      reviewsCount: 256,
      stock: 100,
      description: '2m durable USB-C charging cable'
    },
    {
      id: 4,
      title: 'Portable Power Bank',
      price: 49.99,
      originalPrice: 69.99,
      image: mainImage,
      category: 'Electronics',
      rating: 4.3,
      reviewsCount: 89,
      stock: 30,
      description: '20000mAh portable power bank with fast charging'
    },
    {
      id: 5,
      title: 'Laptop Cooling Pad',
      price: 39.99,
      originalPrice: 49.99,
      image: mainImage,
      category: 'Accessories',
      rating: 4.2,
      reviewsCount: 67,
      stock: 22,
      description: 'Dual fan laptop cooling pad with USB power'
    },
    {
      id: 6,
      title: 'Wireless Mouse',
      price: 34.99,
      originalPrice: 44.99,
      image: mainImage,
      category: 'Accessories',
      rating: 4.6,
      reviewsCount: 134,
      stock: 40,
      description: 'Ergonomic wireless mouse with precision tracking'
    },
    {
      id: 7,
      title: 'USB Hub Adapter',
      price: 24.99,
      originalPrice: 34.99,
      image: mainImage,
      category: 'Cables',
      rating: 4.1,
      reviewsCount: 52,
      stock: 60,
      description: '7-port USB hub with fast data transfer'
    },
    {
      id: 8,
      title: 'Screen Protector Pack',
      price: 14.99,
      originalPrice: 19.99,
      image: mainImage,
      category: 'Accessories',
      rating: 4.4,
      reviewsCount: 201,
      stock: 75,
      description: 'Pack of 3 tempered glass screen protectors'
    },
    {
      id: 9,
      title: 'Mechanical Keyboard',
      price: 89.99,
      originalPrice: 119.99,
      image: mainImage,
      category: 'Electronics',
      rating: 4.7,
      reviewsCount: 156,
      stock: 18,
      description: 'RGB mechanical keyboard with custom switches'
    },
    {
      id: 10,
      title: 'Phone Case Combo',
      price: 22.99,
      originalPrice: 29.99,
      image: mainImage,
      category: 'Accessories',
      rating: 4.2,
      reviewsCount: 98,
      stock: 85,
      description: 'Protective phone case with screen protector'
    },
    {
      id: 11,
      title: '4K Webcam',
      price: 129.99,
      originalPrice: 159.99,
      image: mainImage,
      category: 'Electronics',
      rating: 4.5,
      reviewsCount: 73,
      stock: 12,
      description: '4K resolution webcam with auto-focus'
    },
    {
      id: 12,
      title: 'Cable Organizer Set',
      price: 16.99,
      originalPrice: 22.99,
      image: mainImage,
      category: 'Cables',
      rating: 4.3,
      reviewsCount: 44,
      stock: 70,
      description: 'Set of 5 cable organizers and clips'
    }
  ])

  // State for filters and sorting
  const [selectedCategory, setSelectedCategory] = useState('All')
  const [priceRange, setPriceRange] = useState([0, 300])
  const [sortBy, setSortBy] = useState('newest')
  const [searchTerm, setSearchTerm] = useState('')

  // Extract unique categories
  const categories = ['All', ...new Set(allProducts.map(p => p.category))]

  // Filter and sort products
  const filteredProducts = useMemo(() => {
    let result = allProducts.filter(product => {
      const matchCategory = selectedCategory === 'All' || product.category === selectedCategory
      const matchPrice = product.price >= priceRange[0] && product.price <= priceRange[1]
      const matchSearch = product.title.toLowerCase().includes(searchTerm.toLowerCase())
      return matchCategory && matchPrice && matchSearch
    })

    // Sort
    switch (sortBy) {
      case 'price-low':
        result.sort((a, b) => a.price - b.price)
        break
      case 'price-high':
        result.sort((a, b) => b.price - a.price)
        break
      case 'rating':
        result.sort((a, b) => b.rating - a.rating)
        break
      case 'newest':
      default:
        // Keep original order (newest first)
        break
    }

    return result
  }, [selectedCategory, priceRange, sortBy, searchTerm])

  const handleProductClick = (productId) => {
    navigate(`/pdp/${productId}`)
  }

  return (
    <div className="min-w-screen bg-gray-50 pb-10 overflow-x-hidden">
      {/* Header */}
      <div className="bg-white  shadow-sm">
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-4xl font-extrabold bg-linear-to-r from-[#00FF04] to-[#FFA60C] bg-clip-text text-transparent text-center py-2">
            Jasiri Store
          </h1>
        </div>
        
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8 flex gap-6 ">
        {/* Sidebar - Filters */}
        <div className="w-64 shrink-0">
          <div className="bg-white rounded-lg p-6 shadow-sm sticky top-20">
            {/* Search */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-2">Search</label>
              <input
                type="text"
                placeholder="Search products..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-green-500"
              />
            </div>

            {/* Categories */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3">Category</label>
              <div className="flex flex-col gap-2">
                {categories.map(cat => (
                  <button
                    key={cat}
                    onClick={() => setSelectedCategory(cat)}
                    className={`text-left px-3 py-2 rounded-md text-sm transition ${
                      selectedCategory === cat
                        ? 'bg-green-500 text-white'
                        : 'hover:bg-gray-100'
                    }`}
                  >
                    {cat}
                  </button>
                ))}
              </div>
            </div>

            {/* Price Range */}
            <div className="mb-6">
              <label className="block text-sm font-semibold mb-3">Price Range</label>
              <div className="flex gap-2 mb-3">
                <input
                  type="number"
                  min="0"
                  max="300"
                  value={priceRange[0]}
                  onChange={(e) => setPriceRange([Math.min(Number(e.target.value), priceRange[1]), priceRange[1]])}
                  className="w-1/2 border border-gray-300 rounded-md px-2 py-1 text-xs focus:outline-green-500"
                  placeholder="Min"
                />
                <input
                  type="number"
                  min="0"
                  max="300"
                  value={priceRange[1]}
                  onChange={(e) => setPriceRange([priceRange[0], Math.max(Number(e.target.value), priceRange[0])])}
                  className="w-1/2 border border-gray-300 rounded-md px-2 py-1 text-xs focus:outline-green-500"
                  placeholder="Max"
                />
              </div>
              <div className="text-xs text-gray-600">
                ${priceRange[0]} - ${priceRange[1]}
              </div>
            </div>

            {/* Sort */}
            <div>
              <label className="block text-sm font-semibold mb-2">Sort By</label>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="w-full border border-gray-300 rounded-md px-3 py-2 text-sm focus:outline-green-500"
              >
                <option value="newest">Newest</option>
                <option value="price-low">Price: Low to High</option>
                <option value="price-high">Price: High to Low</option>
                <option value="rating">Highest Rated</option>
              </select>
            </div>
          </div>
        </div>

        {/* Main Content - Products Grid */}
        <div className="flex-1">
          {/* Results Count */}
          <div className="mb-6 flex items-center justify-between">
            <p className="text-sm text-gray-600">
              Showing <strong>{filteredProducts.length}</strong> product{filteredProducts.length !== 1 ? 's' : ''}
            </p>
          </div>

          {/* Products Grid */}
          {filteredProducts.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredProducts.map(product => (
                <div
                  key={product.id}
                  onClick={() => handleProductClick(product.id)}
                  className="bg-white rounded-lg shadow-sm hover:shadow-lg transition cursor-pointer overflow-hidden"
                >
                  {/* Image Container */}
                  <div className="relative w-full h-48 bg-gray-200 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.title}
                      className="w-full h-full object-cover hover:scale-105 transition duration-300"
                    />
                    {product.originalPrice > product.price && (
                      <div className="absolute top-2 right-2 bg-red-500 text-white px-2 py-1 rounded text-xs font-bold">
                        -{Math.round(((product.originalPrice - product.price) / product.originalPrice) * 100)}%
                      </div>
                    )}
                    {product.stock <= 15 && product.stock > 0 && (
                      <div className="absolute top-2 left-2 bg-orange-500 text-white px-2 py-1 rounded text-xs font-bold">
                        Only {product.stock} left
                      </div>
                    )}
                    {product.stock === 0 && (
                      <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                        <p className="text-white font-bold">Out of Stock</p>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    {/* Category */}
                    <p className="text-xs text-gray-500 uppercase font-semibold">{product.category}</p>

                    {/* Title */}
                    <h3 className="text-sm font-semibold text-gray-800 mt-1 line-clamp-2">
                      {product.title}
                    </h3>

                    {/* Rating */}
                    <div className="flex items-center gap-1 mt-2 text-xs">
                      <span className="text-yellow-500">{"★".repeat(Math.floor(product.rating))}</span>
                      <span className="text-gray-300">{"☆".repeat(5 - Math.floor(product.rating))}</span>
                      <span className="text-gray-600 text-xs">({product.reviewsCount})</span>
                    </div>

                    {/* Price */}
                    <div className="mt-3 flex items-center gap-2">
                      <span className="text-lg font-bold text-green-600">
                        ${product.price.toFixed(2)}
                      </span>
                      {product.originalPrice > product.price && (
                        <span className="text-sm text-gray-400 line-through">
                          ${product.originalPrice.toFixed(2)}
                        </span>
                      )}
                    </div>

                    {/* Add to Cart Button */}
                    <div className="flex gap-2 mt-4">
                      <button
                        onClick={(e) => {
                          e.stopPropagation()
                          handleProductClick(product.id)
                        }}
                        className="flex-1 bg-blue-500 text-white py-2 rounded-md text-sm font-semibold hover:bg-blue-600 transition"
                      >
                        View Product
                      </button>
                      <button
                        disabled={product.stock === 0}
                        className={`flex-1 py-2 rounded-md text-sm font-semibold transition ${
                          product.stock === 0
                            ? 'bg-gray-200 text-gray-500 cursor-not-allowed'
                            : 'bg-[#00FF04] text-white hover:bg-green-500'
                        }`}
                      >
                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No products found matching your filters.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All')
                  setPriceRange([0, 300])
                  setSearchTerm('')
                }}
                className="mt-4 px-4 py-2 bg-green-500 text-white rounded-md text-sm"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

export default PLP