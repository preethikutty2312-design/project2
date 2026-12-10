
import React, { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";

export const ProductListing = () => {
    const [products, setProducts] = useState([]);
    const params = useParams();

    useEffect(() => {
        const url = params.category
            ? `https://fakestoreapi.com/products/category/${params.category}`
            : "https://fakestoreapi.com/products";

        fetch(url)
            .then(response => response.json())
            .then(data => setProducts(data))
            .catch(error => console.log("Error fetching products:", error));
    }, [params.category]);

    return (
        <>
            <h2>Product Listing</h2>
            <section id="gallary">
                {products.map(production => (
                    <div key={production.id}>
                        <img src={production.image} alt={production.title} />
                        <ul>
                            <li>{production.title}</li>
                            <li>Price: {production.price}</li>
                            <li>Rating: {production.rating?.rate}</li>
                            <li>
                                <Link to={`/product/${production.id}`}>
                                    View Details
                                </Link>
                            </li>
                        </ul>
                    </div>
                ))}
            </section>
        </>
    );
};
