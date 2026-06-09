import { Link } from "react-router-dom";
import PropTypes from "prop-types";

function ProductCard({ product }) {
  return (
    <div className="product-card">
      <img src={product.image} alt={product.name} />
      <div className="product-card-info">
        <h2>{product.name}</h2>
        <p className="price">{product.price} €</p>
        <Link to={`/products/${product.id}`}>Veure detall</Link>
      </div>
    </div>
  );
}

// Definim el tipus de cada prop
ProductCard.propTypes = {
  product: PropTypes.shape({
    id: PropTypes.number,
    name: PropTypes.string,
    description: PropTypes.string,
    price: PropTypes.number,
    image: PropTypes.string,
  }),
};

export default ProductCard;