import { useCart } from '../hooks/useCart';
import { useNavigate } from 'react-router-dom';

export default function Cart() {
  const { cart, removeFromCart, clearCart, addToCart } = useCart();
  const navigate = useNavigate();

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  const handlePlaceOrder = () => {
    navigate("/payment"); // redirect to payment selection page
  };

  return (
    <div className="max-w-3xl mx-auto my-8 px-3 text-black">
      <h1 className="text-2xl font-bold mb-4">🛒 Your Cart</h1>

      {cart.length === 0 ? (
        <p className="text-gray-600">Your cart is empty.</p>
      ) : (
        <>
          <ul className="space-y-3">
            {cart.map((item) => (
              <li
                key={item.id}
                className="flex justify-between items-center bg-gray-100 p-3 rounded border"
              >
                {/* Product Info */}
                <div className="flex items-center gap-3">
                  <img
                    src={item.image}
                    alt={item.title}
                    className="w-12 h-12 object-contain"
                  />
                  <div className="text-sm">
                    <h3 className="font-semibold">{item.title}</h3>
                    <p className="text-gray-500">
                      ${item.price} × {item.quantity}
                    </p>
                  </div>
                </div>

                {/* Controls */}
                <div className="flex items-center gap-2">
                  <button
                    onClick={() => addToCart({ ...item, quantity: 1 })}
                    className="px-2 py-1 bg-black text-white rounded hover:bg-gray-800 text-xs"
                  >
                    +
                  </button>
                  <span className="text-sm">{item.quantity}</span>
                  <button
                    onClick={() => {
                      if (item.quantity > 1) {
                        removeFromCart(item.id);
                        addToCart({ ...item, quantity: item.quantity - 1 });
                      } else {
                        removeFromCart(item.id);
                      }
                    }}
                    className="px-2 py-1 bg-black text-white rounded hover:bg-gray-800 text-xs"
                  >
                    -
                  </button>

                  {/* Delete → Yellow */}
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="px-2 py-1 bg-yellow-400 text-black rounded hover:bg-yellow-500 text-xs"
                  >
                    Remove
                  </button>
                </div>
              </li>
            ))}
          </ul>

          {/* Bottom Summary */}
          <div className="mt-4 flex justify-between items-center text-sm">
            <h2 className="font-bold">Total: ${total.toFixed(2)}</h2>
            <div className="flex gap-2">
              <button
                onClick={handlePlaceOrder}
                className="bg-black text-white px-3 py-1 rounded hover:bg-gray-800"
              >
                Place Order
              </button>
              <button
                onClick={clearCart}
                className="bg-yellow-400 text-black px-3 py-1 rounded hover:bg-yellow-500"
              >
                Clear Cart
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}
