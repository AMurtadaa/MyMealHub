import AddToCart from "../../features/cart/AddToCart";
const MenuItemCard = ({ item }) => {
  return (
    <div className="border p-4 rounded-lg shadow hover:shadow-lg transition duration-300">
      <img
        src={item.imageURL || 'https://placehold.co/400x300?text=Menu+Item'}
        alt={item.name}
        className="w-full h-40 object-cover rounded mb-3"
      />
      <h3 className="text-lg font-semibold">{item.name}</h3>
      <p className="text-gray-600 text-sm">{item.description || 'No description available.'}</p>
      <p className="mt-2 font-bold text-green-700">${item.price.toFixed(2)}</p>
      <AddToCart itemId={item._id}/>
    </div>
  );
};

export default MenuItemCard;
