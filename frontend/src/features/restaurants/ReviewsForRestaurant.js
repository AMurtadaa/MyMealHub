import { useGetReviewsQuery } from '../reviews/reviewApiSlice';
import ReviewCard from '../../components/Review/ReviewCard';
import { useParams } from 'react-router-dom';

const ReviewsForRestaurant = () => {

  const restaurantId = '682e0a889697d56f68f13623'
  // Fetching reviews using the query hook
  const { data: reviews, error, isLoading } = useGetReviewsQuery(restaurantId);

  if (isLoading) {
    return <p>Loading reviews...</p>;
  }

  if (error) {
    return <p>Error fetching reviews.</p>;
  }

  return (
    <section>
        <h1 className="text-2xl font-bold mb-4">All Comments</h1>
      {reviews && reviews.length > 0 ? (
        <div className="space-y-4">
          {reviews.map(review => (
            <ReviewCard key={review._id} review={review} />
          ))}
        </div>
      ) : (
        <p className="text-black-500">No reviews yet for this restaurant.</p>
      )}
    </section>
  );
};

export default ReviewsForRestaurant;