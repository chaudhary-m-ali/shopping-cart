import React, { useEffect } from "react";
import Navbar from "./Navbar";
import { useDispatch, useSelector } from "react-redux";
import { fetchproducts } from "../features/shoppingcart/productSlice";
import { addToCart } from "../features/shoppingcart/cartSlice";
const ProductList = () => {
  // const [products, setProducts] = useState([]);
  const { items: products, status } = useSelector((state) => state.products);
  const dispatch = useDispatch();
  useEffect(() => {
    if (status === "idle") {
      dispatch(fetchproducts());
    }
  }, [status]);
  if (status === "loading") {
    return <div className="loading">Loading Products...</div>;
  }
  if (status === "failed") {
    return <div className="failed">Failed to Load Products.Try again</div>;
  }
  return (
    <>
      <div>
        <Navbar />
        <div className="product-list">
          {products.map((product, idx) => {
            return (
              <div key={idx} className="product-card">
                <img src={product.image} alt={product.title} />
                <h2>
                  {product.title.length > 20
                    ? `${product.title.slice(0, 20)}...`
                    : product.title}
                </h2>
                <p>Price:${product.price}</p>
                <button onClick={() => dispatch(addToCart(product))}>
                  Add To Cart
                </button>
              </div>
            );
          })}
        </div>
      </div>
    </>
  );
};

export default ProductList;
