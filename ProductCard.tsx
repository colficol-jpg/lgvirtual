export default function ProductCard({ product }: any) {
  return (
    <div className="bg-white shadow-md rounded-lg overflow-hidden hover:shadow-xl transition-shadow">
      <img src={product.image} alt={product.name} className="w-full h-56 object-cover" />
      <div className="p-4">
        <h4 className="text-lg font-semibold mb-2">{product.name}</h4>
        <p className="text-gray-600 mb-2">{product.description}</p>
        <p className="text-primary font-bold text-xl">${product.price}</p>
        <button className="mt-3 bg-primary text-white w-full py-2 rounded-lg">Comprar</button>
      </div>
    </div>
  )
}