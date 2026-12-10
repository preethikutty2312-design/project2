
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export const ProductDetails = ({ cartItems, setCartItems }) => {
    const [product, setProduct] = useState(null);
    const { id } = useParams();

    useEffect(() => {
        fetch(`https://fakestoreapi.com/products/${id}`)
            .then(response => response.json())
            .then(data => setProduct(data))
            .catch(error => console.log(error));
    }, [id]);

    if (!product) return <h2>Loading...</h2>;

    const addToCart = () => {
        setCartItems([...cartItems, product]);
        alert("Added to Cart!");
    };

    return (
        <div>
            <h2>Product Details</h2>
            <img src={product.image} alt={product.title} width="200" />
            <h3>{product.title}</h3>
            <p>{product.description}</p>
            <p>Price: ${product.price}</p>
            <p>Rating: {product.rating?.rate}</p>
            <button onClick={addToCart}>Add to Cart</button>
            <br /><br />
            <Link to="/">Back to Products</Link>
        </div>
    );
};
