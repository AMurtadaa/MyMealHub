import { useGetMenuItemsByRestaurantQuery } from '../menu/menuApiSlice'
import { useGetOrdersByRestaurantQuery } from '../order/orderApiSlice'
import { useGetReviewsQuery } from '../reviews/reviewApiSlice'
import { Link } from 'react-router-dom';


// TEMP: hardcoded ID
const restaurantId = '682e0a889697d56f68f13623'

const Overview = () => {
  const { data: menuItems = [], isLoading: loadingMenu } = useGetMenuItemsByRestaurantQuery(restaurantId)
  const { data: orders = [], isLoading: loadingOrders } = useGetOrdersByRestaurantQuery()
  const { data: reviews = [], isLoading: loadingReviews } = useGetReviewsQuery(restaurantId)

  if (loadingMenu || loadingOrders || loadingReviews) return <p>Loading dashboard data...</p>

  const myReviews = reviews.filter(r => r.restaurant === restaurantId)
  const averageRating = myReviews.length > 0
    ? (myReviews.reduce((acc, r) => acc + r.rating, 0) / myReviews.length).toFixed(1)
    : 'N/A'

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Overview</h2>
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
        <div className="bg-white rounded shadow p-4">
          <h3 className="text-lg font-semibold">Menu Items</h3>
          <p className="text-2xl">{menuItems.length}</p>
        </div>
        < Link to="/restaurant-dashboard/restaurantorders">
        <div className="bg-white rounded shadow p-4">
          <h3 className="text-lg font-semibold">Orders</h3>
          <p className="text-2xl">{orders.length}</p>
        </div>
        </Link>
        < Link to="reviewsForRestaurant ">
        <div className="bg-white rounded shadow p-4">
          <h3 className="text-lg font-semibold">Avg. Rating</h3>
          <p className="text-2xl">{averageRating}</p>
        </div>
        </Link>
      </div>
    </div>
  )
}

export default Overview
