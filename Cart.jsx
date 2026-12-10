
export const Cart = ({ cartItems, setCartItems }) => {
    const removeItem = (id) => {
        setCartItems(cartItems.filter(item => item.id !== id));
    };

    return (
        <div>
            <h2>Shopping Cart</h2>

            {cartItems.length === 0 ? (
                <p>Your cart is empty</p>
            ) : (
                cartItems.map(item => (
                    <div key={item.id}>
                        <h4>{item.title}</h4>
                        <p>Price: ${item.price}</p>
                        <p>Quantity: {item.quantity}</p>
                        <button onClick={() => removeItem(item.id)}>
                            Remove
                        </button>
                    </div>
                ))
            )}
        </div>
    );
};
