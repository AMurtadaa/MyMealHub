import { useGetOrdersByRestaurantQuery, useUpdateOrderStatusMutation } from '../../features/order/orderApiSlice';

const RestaurantOrders = () => {
  const { data: orders = [], isLoading, isError, error } = useGetOrdersByRestaurantQuery();
  const [updateOrderStatus] = useUpdateOrderStatusMutation();

  const handleStatusChange = async (id, newStatus) => {
    try {
      await updateOrderStatus({ id, status: newStatus }).unwrap();
      console.log('Status updated successfully');
    } catch (err) {
      console.error('Failed to update status:', err);
    }
  };

  if (isLoading) return <p>Loading orders...</p>;
  if (isError) return <p>Error: {error?.data?.message || error?.error}</p>;
  

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-4">Orders</h3>
      {orders.length === 0 ? (
        <p>No orders yet.</p>
      ) : (
        <ul className="space-y-4">
          {orders.map(order => (
            <li key={order._id} className="p-4 bg-white rounded shadow">
              <div className="mb-2">
                <strong>Customer:</strong> {order.user?._id || 'N/A'}
              </div>
              <div className="mb-2">
                <strong>Items:</strong> {order.items.map(i => i.menuItem?.name).join(', ')}
              </div>
              <div className="mb-2">
                <strong>Total:</strong> ${order.totalPrice.toFixed(2)}
              </div>
              <div className="mb-2">
                <strong>Status:</strong> {order.status}
              </div>
              <div className="flex gap-2">
                {order.status === 'Pending' && (
                  <button
                    onClick={() => handleStatusChange(order._id, 'Preparing')}
                    className="bg-yellow-500 text-white px-3 py-1 rounded"
                  >
                    Start Preparing
                  </button>
                )}
                {order.status === 'Preparing' && (
                  <button
                    onClick={() => handleStatusChange(order._id, 'Ready for Pickup')}
                    className="bg-green-600 text-white px-3 py-1 rounded"
                  >
                    Ready for Pickup
                  </button>
                )}
                {order.status === 'Ready for Pickup' && (
                  <button
                    onClick={() => handleStatusChange(order._id, 'Completed')}
                    className="bg-blue-600 text-white px-3 py-1 rounded"
                  >
                    Mark Completed
                  </button>
                )}
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default RestaurantOrders;
