const ReviewCard = ({ review }) => (
  <div className="bg-white p-4 shadow rounded mb-4">
    <h4 className="font-bold">{review.user?.username || 'Anonymous'}</h4>
    <p className="text-sm text-gray-600">⭐ {review.rating}/5</p>
    <p className="mt-1 text-gray-700">{review.comment}</p>
  </div>
)

export default ReviewCard
