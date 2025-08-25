import { useState } from 'react';
import { useParams } from 'react-router-dom';
import { useGetRestaurantByIdQuery } from '../features/restaurants/restaurantApiSlice';
import { useGetMenuItemsByRestaurantQuery } from '../features/menu/menuApiSlice';
import { useGetReviewsQuery } from '../features/reviews/reviewApiSlice';
import MenuItemCard from '../components/Menu/MenuItemCard';
import ReviewCard from '../components/Review/ReviewCard';
import AddReviewForm from '../components/Review/ReviewForm';

const RestaurantDetailPage = () => {
  const { restaurantId } = useParams();
  const { data: restaurant, isLoading, isError } = useGetRestaurantByIdQuery(restaurantId);
  const { data: menuItems = [] } = useGetMenuItemsByRestaurantQuery(restaurantId);
  const { data: reviews = [] } = useGetReviewsQuery(restaurantId);
  const [showModal, setShowModal] = useState(false);

  if (isLoading) return <div className="text-center py-10"><p className="text-xl">Loading restaurant details...</p></div>;
  if (isError || !restaurant) return <div className="text-center py-10"><p className="text-xl text-red-500">Restaurant not found.</p></div>;

  return (
    <div className="container mx-auto px-4 relative">
      <header className="my-8 p-6 bg-white rounded-lg shadow-xl border border-gray-200">
        <img src={restaurant.imageURL || 'https://placehold.co/800x400?text=Restaurant+Image'} alt={restaurant.name} className="w-full h-64 md:h-96 object-cover rounded-lg mb-6 shadow-md" />
        <h1 className="text-5xl font-bold text-gray-800 mb-3">{restaurant.name}</h1>
        <p className="text-lg text-yellow-600 mb-2">{restaurant.cuisineType}</p>
        <p className="text-gray-600 mb-4">{restaurant.description}</p>
        <div className="flex flex-wrap gap-4 text-sm text-gray-700">
          <span>📍 {restaurant.address}</span>
          <span>📞 {restaurant.phone}</span>
          <span className="text-yellow-500 font-bold">⭐ {restaurant.rating?.toFixed(1)} ({reviews.length} reviews)</span>
        </div>
      </header>

      <section className="mb-12">
        <h2 className="text-3xl font-semibold mb-6 text-gray-800">Menu</h2>
        {menuItems.length > 0 ? (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {menuItems.map(item => (
              <MenuItemCard key={item._id} item={item} restaurantId={restaurant._id} />
            ))}
          </div>
        ) : (
          <p className="text-gray-500">No menu items available at the moment.</p>
        )}
      </section>

      <section>
        <h2 className="text-3xl font-semibold mb-6 text-gray-800">Reviews</h2>
        <button
          className="mb-4 bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded shadow transition duration-200"
          onClick={() => setShowModal(true)}
        >
         Leave a Review
        </button>

        {reviews.length > 0 ? (
          <div className="space-y-4">
            {reviews.map(review => (
              <ReviewCard key={review._id} review={review} />
            ))}
          </div>
        ) : (
          <p className="text-black-500">No reviews yet for this restaurant.</p>
        )}
      </section>

      {/* Floating Review Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50">
          <div className="bg-white p-6 rounded-lg shadow-lg w-full max-w-md relative">
            <button
              className="absolute top-2 right-2 text-black-500 hover:text-yellow text-2xl"
              onClick={() => setShowModal(false)}
            >
              ✖
            </button>
            <AddReviewForm
              restaurantId={restaurant._id}
              userId="682e004d1eb00ad2e87213eb"
              onClose={() => setShowModal(false)}
            />
          </div>
        </div>
      )}
    </div>
  );
};

export default RestaurantDetailPage;
