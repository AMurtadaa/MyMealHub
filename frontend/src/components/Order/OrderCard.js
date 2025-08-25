const OrderCard = ({ order }) => {
  const date = new Date(order.createdAt).toLocaleString(); // fix date

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex justify-between items-center mb-4">
        <h3 className="text-xl font-semibold">{order.restaurant?.name || 'Unknown Restaurant'}</h3>
        <span className="text-sm text-gray-500">{date}</span>
      </div>

      <ul className="mb-4 space-y-1">
        {order.items.map((item, idx) => (
          <li key={idx} className="text-gray-700 text-sm">
            {item.quantity}× {item.menuItem?.name || 'Unnamed'} — ${item.menuItem?.price ? (item.menuItem.price * item.quantity).toFixed(2) : 'N/A'}
          </li>
        ))}
      </ul>

      <div className="flex justify-between items-center">
        <p className="text-lg font-bold text-gray-800">
          Total: ${order.totalPrice.toFixed(2)}
        </p>
        <p className="text-sm font-medium text-blue-600">
          Status: {order.status}
        </p>
      </div>
    </div>
  );
};

export default OrderCard;
