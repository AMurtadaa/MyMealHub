import { Link } from 'react-router-dom';

const RestaurantCard = ({ restaurant}) => {
  return (
    <Link to={`/restaurants/${restaurant._id}`} className="block hover:shadow-lg transition-shadow duration-200">
      <div className="bg-white rounded-lg shadow-md overflow-hidden">
        <img
          src={restaurant.imageURL || 'https://placehold.co/400x300?text=Restaurant'}
          alt={restaurant.name}
          className="w-full h-48 object-cover"
        />
        <div className="p-4">
          <h3 className="text-xl font-semibold text-gray-800">{restaurant.name}</h3>
          <p className="text-sm text-gray-500">{restaurant.cuisineType}</p>
          <p className="text-sm text-gray-400">{restaurant.address}</p>
          <p className="text-yellow-500 mt-2">{restaurant.rating || 0}⭐️ ({restaurant.reviewsCount || 0})</p>
        </div>
      </div>
    </Link>
  );
};

export default RestaurantCard;
