import { Routes, Route, useLocation } from 'react-router-dom';
import HomePage from './pages/HomePage';
import Footer from './components/Common/Footer';
import NavBar from './components/Common/Navbar';
import RestaurantPage from './pages/RestauarantPage';
import MyOrder from './pages/MyOrdersPage';
import About from './pages/About';
import Cart from './pages/Cart';
import RestaurantRegisterForm from './features/restaurants/RestaurantRegisterForm';
import RestaurantDetailPage from './pages/RestaurantDetailPage';
import UserList from './features/user/UserList';
import EditUser from './features/user/EditUser';
import NewUser from './features/user/NewUser';
import RestaurantDashboardLayout from './features/restaurants/RestaurantDashboardLayout';
import Overview from './features/restaurants/Overview';
import RestaurantOrders from './features/order/restaurantOrders';
import MenuManagement from './features/menu/MenuManagements';
import ProfilePage from './features/profile/profilePage'
import ReviewsForRestaurant from './features/restaurants/ReviewsForRestaurant';
import 'bootstrap/dist/css/bootstrap.min.css';
import './index.css';
import './App.css';

function App() {
  const location = useLocation();

  // Check if current route starts with /restaurant-dashboard
  const isDashboard = location.pathname.startsWith('/restaurant-dashboard');

  return (
    <>
      {!isDashboard && <NavBar />}
      
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/restaurants" element={<RestaurantPage />} />
        <Route path="/restaurants/:restaurantId" element={<RestaurantDetailPage />} />
        <Route path="/myOrders" element={<MyOrder />} />
        <Route path="/cart" element={<Cart />} />
        <Route path="/about" element={<About />} />
        <Route path="/user" element={<UserList />} />
        <Route path="/user/new" element={<NewUser />} />
        <Route path="/user/edit/:id" element={<EditUser />} />
        <Route path="/restaurant/register" element={<RestaurantRegisterForm />} />

        <Route path="/restaurant-dashboard" element={<RestaurantDashboardLayout />}>
          <Route path="overview" element={<Overview />} />
          <Route path="menu" element={<MenuManagement />} />
          <Route path="restaurantorders" element={<RestaurantOrders />} />
          <Route path="profilePage" element={<ProfilePage />} />
          <Route path="overview/reviewsForRestaurant" element={<ReviewsForRestaurant  />} />
        </Route>
      </Routes>

      <Footer />
    </>
  );
}

export default App;
