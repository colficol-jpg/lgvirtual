import ProductCard from './ProductCard'
import products from '@/data/products'

export default function ProductGrid() {
  return (
    <section className="max-w-7xl mx-auto py-10 px-4">
      <h3 className="text-2xl font-semibold mb-6 text-center">Nuestros televisores destacados</h3>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8">
        {products.map((product) => (
          <ProductCard key={product.id} product={product} />
        ))}
      </div>
    </section>
  )
}