import { Link, useNavigate } from 'react-router-dom';
import {
  useGetCartQuery,
  useUpdateCartItemMutation,
  useRemoveFromCartMutation,
  useClearCartMutation
} from '../features/cart/cartApiSlice';

import { usePlaceOrderMutation } from '../features/order/orderApiSlice';

const Cart = () => {
  const navigate = useNavigate();

  // Fetch cart
  const { data: cart = {}, isLoading } = useGetCartQuery();
  const cartItems = cart.items || [];

  // Cart mutations
  const [updateCartItem] = useUpdateCartItemMutation();
  const [removeFromCart] = useRemoveFromCartMutation();
  const [clearCart] = useClearCartMutation();
  const [placeOrder] = usePlaceOrderMutation();

  // Calculate total
  const cartTotal = cartItems.reduce(
    (sum, item) => sum + item.menuItem.price * item.quantity,
    0
  );

  // Handle checkout
  const handleCheckout = async () => {
    if (cartItems.length === 0) return alert('Your cart is empty.');
    console.log('Cart items:', cartItems)


    const restaurantId = cartItems[0]?.menuItem?.restaurant?._id || cartItems[0]?.menuItem?.restaurant;

    const orderData = {
      restaurant: restaurantId,
      items: cartItems.map(item => ({
        menuItem: item.menuItem._id,
        quantity: item.quantity
      }))
    }

    try {
      console.log('Placing order with:', orderData)
      await placeOrder(orderData).unwrap();
      await clearCart();
      alert('Order placed successfully!');
      navigate('/myOrders');
    } catch (error) {
      console.error(error);
      alert('Failed to place order.');
    }
  };

  // Loading state
  if (isLoading) {
    return <p className="text-center py-10">Loading cart...</p>;
  }

  // Empty cart UI
  if (cartItems.length === 0) {
    return (
      <div className="text-center py-10">
        <h1 className="text-3xl font-bold mb-4">Your Cart is Empty</h1>
        <Link to="/restaurants" className="text-blue-600 hover:underline">
          Browse Restaurants &rarr;
        </Link>
      </div>
    );
  }

  // Cart UI
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6 text-center">Your Shopping Cart</h1>

      <div className="bg-white shadow rounded p-6 w-full">
        {cartItems.map(item => (
          <div key={item._id} className="flex flex-col md:flex-row justify-between items-center border-b py-4">
            <div className="flex items-center">
              <img
                src={item.menuItem.imageURL || 'https://placehold.co/64x64?text=No+Image'}
                alt={item.menuItem.name}
                className="w-16 h-16 object-cover rounded mr-4"
              />
              <div>
                <h3 className="font-semibold">{item.menuItem.name}</h3>
                <p className="text-sm text-gray-500">${item.menuItem.price.toFixed(2)}</p>
              </div>
            </div>
            <div className="flex items-center gap-3">
              <input
                type="number"
                value={item.quantity}
                min="1"
                onChange={(e) =>
                  updateCartItem({ itemId: item._id, quantity: parseInt(e.target.value) })
                }
                className="w-14 border p-1 text-center rounded"
              />
              <p className="font-medium">${(item.menuItem.price * item.quantity).toFixed(2)}</p>
              <button onClick={() => removeFromCart(item._id)} className="text-red-500 hover:text-red-700">🗑️</button>
            </div>
          </div>
        ))}

        <div className="mt-6 flex justify-between items-center">
          <p className="text-xl font-semibold">Total: ${cartTotal.toFixed(2)}</p>
          <div className="flex gap-3">
            <button onClick={() => clearCart()} className="bg-gray-300 px-4 py-2 rounded">Clear Cart</button>
            <button onClick={handleCheckout} className="bg-green-600 text-white px-4 py-2 rounded">Checkout</button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Cart;
