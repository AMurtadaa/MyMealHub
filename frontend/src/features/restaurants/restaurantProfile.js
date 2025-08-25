const RestaurantProfile = ({ restaurant }) => {
  console.log('Received restaurant:', restaurant)
  return (
    <div className="bg-white p-6 rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Restaurant Owner Profile</h2>

      {restaurant ? (
        <div className="mt-4">
          <h3 className="text-xl font-semibold mb-2">Restaurant Info</h3>
          <p><strong>Name:</strong> {restaurant.name}</p>
          <p><strong>Location:</strong> {restaurant.address}</p>
          <p><strong>Coordinates:</strong> {restaurant.location?.coordinates?.join(', ')}</p>
          <p><strong>Cuisine Type:</strong> {restaurant.cuisineType}</p>
        </div>
      ) : (
        <p className="mt-4 text-gray-600">No restaurant linked to this account.</p>
      )}
    </div>
  )
}

export default RestaurantProfile
