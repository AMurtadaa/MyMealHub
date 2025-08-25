import { useState, useEffect } from 'react';
import RestaurantCard from '../components/Restaurant/RestaurantCard';
import { useGetAllRestaurantsQuery } from '../features/restaurants/restaurantApiSlice';


const RestauarantPage = () => { 

  const [searchTerm, setSearchTerm] = useState("");

  const { data: restaurants = [], isLoading, isError, error } = useGetAllRestaurantsQuery();


  const filteredRestaurants = restaurants.filter(r => 
    r.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    r.cuisineType.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (isLoading) return <p className="text-center py-8">Loading restaurants...</p>;
  if (isError) return <p className="text-center text-red-500">Error: {error?.data?.message || error.toString()}</p>;


  return (
    <div className="container mx-auto px-4">
      <h1 className="text-4xl font-bold text-center my-8 text-gray-800">Discover Restaurants</h1>
      <div className="flex justify-center mb-8">
        <input 
          type="text"
          placeholder="Search by name or cuisine..."
          className="w-full max-w-md p-3 border border-gray-300 rounded-lg shadow-sm focus:ring-2 focus:ring-yellow-500 focus:outline-none"
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
        />
        </div>

      {filteredRestaurants.length > 0 ? (
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {filteredRestaurants.map((restaurant) => (
            <RestaurantCard key={restaurant._id} restaurant={restaurant} />
          ))}
        </div>
      ) : (
        <p className="text-center text-xl text-gray-500 py-10">No restaurants found matching your search.</p>
      )}
    </div>
  );
};

export default RestauarantPage