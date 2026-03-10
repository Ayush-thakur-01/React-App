function ProductCard({ product }) {
  return (
    <div className="bg-white rounded-2xl shadow-md hover:shadow-lg transition-shadow duration-200 p-6 flex flex-col gap-3">
      <h3 className="text-lg font-semibold text-gray-800">{product.name}</h3>
      <span className="inline-block self-start px-3 py-1 text-xs font-medium rounded-full bg-indigo-100 text-indigo-700">
        {product.category}
      </span>
      <p className="text-2xl font-bold text-gray-900 mt-auto">
        ₹{product.price.toLocaleString("en-IN")}
      </p>
    </div>
  );
}

export default ProductCard;
