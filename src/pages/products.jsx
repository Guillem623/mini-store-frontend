import Seo from "../components/Seo";
import ProductCard from "../components/ProductCard";
import products from "../data/products";

// Pàgina que mostra el llistat de tots els productes
function Products() {
  return (
    <main>
      <Seo
        title="Catàleg de productes | Mini Store"
        description="Descobreix els productes disponibles a la nostra botiga online."
      />

      <h1>Catàleg de productes</h1>

      {/* Recorrem la llista de productes i mostrem una targeta per cadascun */}
      <div className="products-grid">
        {products.map(function(product) {
          return (
            <ProductCard key={product.id} product={product} />
          );
        })}
      </div>
    </main>
  );
}

export default Products;