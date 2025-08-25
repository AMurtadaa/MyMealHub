import { Link } from 'react-router-dom';
import '../App.css'

const HomePage = () => {
  return (
    <div className="home-container">
      <h1 className="home-heading">Welcome to MyMeal Hub!</h1>
      <p className="home-description">Your one-stop solution for delicious food pick-ups.</p>
      <Link to="/restaurants" className="browse-button">
        Browse Restaurants
      </Link>
    </div>
  );
};

export default HomePage;
