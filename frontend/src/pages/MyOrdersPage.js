import { useGetMyOrdersQuery } from '../features/order/orderApiSlice';
import OrderCard from '../components/Order/OrderCard';

const MyOrdersPage = () => {
  const { data: orders = [], isLoading, isError, error } = useGetMyOrdersQuery();

  if (isLoading) return (
    <div className="text-center py-10">
      <p className="text-xl text-gray-600">Loading your orders...</p>
    </div>
  );

  if (isError) return (
    <div className="text-center py-10">
      <p className="text-xl text-red-500">Error: {error?.data?.message || error.message}</p>
    </div>
  );

  return (
    <div className="container mx-auto px-4">
      <h1 className="text-4xl font-bold text-center my-8 text-gray-800">My Orders</h1>
      {orders.length > 0 ? (
        <div className="space-y-6">
          {orders.map(order => (
            <OrderCard key={order._id} order={order} />
          ))}
        </div>
      ) : (
        <p className="text-center text-xl text-gray-500 py-10">You have no past orders.</p>
      )}
    </div>
  );
};

export default MyOrdersPage;