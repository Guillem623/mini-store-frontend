import { useParams, Link } from "react-router-dom";
import Seo from "../components/Seo";
import products from "../data/products";

function ProductDetail() {
  const { id } = useParams();

  const product = products.find(function(p) {
    return p.id === parseInt(id);
  });

  if (product === undefined) {
    return (
      <main>
        <h1>Producte no trobat</h1>
        <Link to="/products" className="btn">Tornar al catàleg</Link>
      </main>
    );
  }

  return (
    <main>
      <Seo
        title={`${product.name} | Mini Store`}
        description={product.description}
      />
      <div className="product-detail">
        <img src={product.image} alt={product.name} />
        <div className="product-detail-info">
          <h1>{product.name}</h1>
          <p>{product.description}</p>
          <p className="price">{product.price} €</p>
          <Link to="/products" className="btn">Tornar al catàleg</Link>
        </div>
      </div>
    </main>
  );
}

export default ProductDetail;