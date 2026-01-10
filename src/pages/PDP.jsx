import React, { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import mainImage from '../assets/images/download.jpg'
import swal from 'sweetalert'

function PDP() {
  const navigate = useNavigate()

    // Dummy product data
    const [product] = useState({
        mainImage: mainImage,
        title: "Sample Product",
        price: 99.99,
        stock: 20,
        rating: 4,
        reviewsCount: 150,
        description: "This is a detailed description of the sample product. It highlights features, specifications, and other relevant information that helps customers make informed purchasing decisions.",
        features: [
            { feature: 'Material', description: 'High-quality breathable cotton blend' },
            { feature: 'Dimensions', description: '30 x 20 x 10 cm (L x W x H)' },
            { feature: 'Weight', description: 'Approximately 450g' },
            { feature: 'Color', description: 'Available in multiple colors' },
            { feature: 'Warranty', description: '12 months manufacturer warranty' }
        ]
    });

    const array = [1,2,3,4];

    
    const [qty, setQty] = useState(1);       // quantity selector
    const [cartCount, setCartCount] = useState(0);  // total items in cart

    const increaseQty = () => setQty(qty + 1);

    const decreaseQty = () => {
        if (qty > 1) setQty(qty - 1);
    };

    const addToCart = () => {
        setCartCount(cartCount + qty);
        swal(`${qty} item(s) added to cart!`);
    };

    return (
        <div className="min-w-screen h-screen flex flex-col items-center overflow-x-hidden">
        {/* Back Button */}
        <div className="w-full p-4 bg-white shadow-sm">
            <button
                onClick={() => navigate(-1)}
                className="px-4 py-2 bg-gray-300 hover:bg-gray-400 text-gray-800 rounded-md text-sm font-semibold transition"
            >
                ← Back to Products
            </button>
        </div>

        <div className="w-full h-full flex">
        
        {/* Left: Images / Gallery */}
        <div className="w-1/2 h-full flex items-center justify-center p-6">
            <div className="w-full h-[80%] flex flex-col gap-4 items-center">
                
                {/* Main image */}
                <div className="h-2/3 w-[80%] bg-gray-200 rounded-lg">
                    <img src={product.mainImage} className="w-full h-full object-cover rounded-lg" />
                </div>

                {/* Small images */}
                <div className="h-1/3 w-full rounded-lg flex justify-between">
                {[...Array(4)].map((_, i) => (
                    <div key={i} className="w-1/5 h-full bg-gray-200 rounded-lg"></div>
                ))}
                </div>

            </div>
        </div>

        {/* Right: Product details */}
        <div className="w-1/2 h-full p-8">
        <div className="max-w-[700px]">

            {/* Title + Stock */}
            <div className="flex items-center gap-3">
                <h1 className="text-3xl font-bold">{product.title}</h1>

                <p
                    className={`h-6 flex items-center text-sm rounded-2xl px-3 ${
                    product.stock > 0 ? "bg-green-300" : "bg-orange-300"
                    }`}
                >
                    {product.stock > 0 ? "In Stock" : "Out of Stock"}
                </p>
            </div>

            {/* Price */}
            <div className="flex mb-4 items-center gap-6 mt-2">
                <p className="text-xl text-green-600 font-semibold">
                    ${product.price}
                </p>
            </div>

            {/* Rating */}
            <div className="py-4 gap-6">
                <span className="font-medium">Rating: </span>
                <span className="text-yellow-500">{"★".repeat(product.rating)}{"☆".repeat(5- product.rating)}</span>
                <span>({product.reviewsCount} reviews)</span>
            </div>

            {/* Description */}
            <p className="text-gray-700 mb-6">
                {product.description}
            </p>

        <div className="flex flex-col gap-4 mt-6">
        
        {/* Quantity Selector */}
        <div className="flex items-center gap-4">
            
            {/* Decrement Button */}
            <button
            onClick={decreaseQty}
            className="px-4 py-2 bg-gray-200 rounded-md text-lg font-bold hover:bg-green-600 hover:text-white transition-all"
            >
            -
            </button>

            {/* Quantity Display */}
            <span className="px-6 py-2 border rounded-md text-lg font-semibold">
            {qty}
            </span>

            {/* Increment Button */}
            <button
            onClick={increaseQty}
            className="px-4 py-2 bg-gray-200 rounded-md text-lg font-bold hover:bg-green-600 hover:text-white transition-all"
            >
            +
            </button>

        </div>

        {/* Buttons */}
        <div className="flex items-center gap-4">

            {/* Add to Cart */}
            <button
            onClick={addToCart}
            className="bg-[#FFA60C] hover:border-yellow-500 hover:text-yellow-500 hover:bg-transparent border-3 px-6 py-2 rounded-md text-white font-medium transition-all  "
            >
            Add to Cart
            </button>

            {/* Buy Now */}
            <button className="border-3 px-6 py-2 rounded-md bg-transparent hover:text-white border-green-700 text-green-700 hover:bg-green-700 transition-all">
            Buy Now
            </button>

        </div>

        {/* Cart Display */}
        <p className="text-gray-600 text-sm">
            Items in Cart: <span className="font-bold">{cartCount}</span>
        </p>

        </div>
        <div className="w-full  mt-10 rounded-md p-4">
            <table className="w-full table-auto border-collapse">
                <thead>
                    <tr className="bg-yellow-400">
                        <th className="text-left p-2">Feature</th>
                        <th className="text-left p-2">Description</th>
                    </tr>
                </thead>
                <tbody>
                    {product.features && product.features.length > 0 ? (
                        product.features.map((f, idx) => (
                            <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-yellow-100'}>
                                <td className="p-2 align-top font-medium">{f.feature}</td>
                                <td className="p-2 align-top text-sm text-gray-700">{f.description}</td>
                            </tr>
                        ))
                    ) : (
                        <tr>
                            <td className="p-2">—</td>
                            <td className="p-2">No features listed for this product.</td>
                        </tr>
                    )}
                </tbody>
            </table>
        </div>


        </div>
        </div>

        </div>
    </div>

  )
}

export default PDP