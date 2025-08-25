import CustomerProfile from '../user/CustomerProfile'
import RestaurantProfile from '../restaurants/restaurantProfile'
import EditRestaurantForm from '../restaurants/EditRestaurantForm'
import AdminProfile from '../admin/AdminProfile'

const ProfilePage = () => {
  const  userInfo  = {"_id":"683623f3183730bc7f05e6f2","email":"a@gmail.com","name":"Free My","address":"123 Main st","location":{"type":"Point","coordinates":[2,4]},"role":"Restaurant","phone":"12345678","cuisineType":"Chinese","description":"Best Chinese Food","imageURL":"https://placehold.co/400x300?text=Restaurant","rating":0,"isApproved":false,"createdAt":"2025-05-27T20:43:31.165Z","__v":0,"numReviews":0,"reviewsCount":2}
    const role = userInfo?.role

  if (!userInfo) return <p>Loading profile...</p>

  return (
    <div className="p-4 max-w-3xl mx-auto">
      {role === 'Customer' && <CustomerProfile user={userInfo} />}
      {role === 'Restaurant' && <EditRestaurantForm restaurant={userInfo} />}
      {role === 'Admin' && <AdminProfile user={userInfo} />}
    </div>
  )
}

export default ProfilePage