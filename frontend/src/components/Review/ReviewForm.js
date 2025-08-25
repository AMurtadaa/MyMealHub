import { useState } from 'react'
import { useCreateReviewMutation } from '../../features/reviews/reviewApiSlice';


const AddReviewForm = ({ restaurantId, userId, onClose }) => {
  const [rating, setRating] = useState(5)
  const [comment, setComment] = useState('')
  const [addReview, { isLoading, isSuccess, isError, error }] = useCreateReviewMutation()

  const handleSubmit = async (e) => {
    e.preventDefault()
    if (!comment || !rating) return

    try {
      await addReview({ restaurant: restaurantId, user: userId, rating, comment }).unwrap()
      setComment('')
      setRating(5)
      alert('Review submitted!')
      onClose?.()
    } catch (err) {
      console.error('Failed to submit review:', err)
    }
  }

  return (
    <div className="flex justify-center mt-6">
  <form onSubmit={handleSubmit} className="w-full max-w-2xl bg-white p-6 rounded shadow">
    <h3 className="text-xl font-semibold mb-4">Leave a Review</h3>

    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">Rating</label><br></br>
      <select
        value={rating}
        onChange={(e) => setRating(parseInt(e.target.value))}
        className="w-full border border-gray-300 rounded px-3 py-2"
      >
        {[5, 4, 3, 2, 1].map((num) => (
          <option key={num} value={num}>{num} star{num !== 1 && 's'}</option>
        ))}
      </select>
    </div>

    <div className="mb-4">
      <label className="block text-sm font-medium text-gray-700 mb-1">Comment</label><br></br>
      <textarea
        value={comment}
        onChange={(e) => setComment(e.target.value)}
        rows={4}
        className="w-full border border-gray-300 rounded px-3 py-2"
        placeholder="What did you think?"
      />
    </div>

    <button
      type="submit"
      disabled={isLoading}
      className="bg-yellow-500 hover:bg-yellow-600 text-black px-4 py-2 rounded"
    >
      {isLoading ? 'Submitting...' : 'Submit Review'}
    </button>

    {isError && <p className="text-red-500 mt-2">Error: {error?.data?.message || 'Failed to submit review'}</p>}
  </form>
</div>
  )
}

export default AddReviewForm
