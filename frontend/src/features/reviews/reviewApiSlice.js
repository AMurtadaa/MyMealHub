import { apiSlice } from '../../app/api/apiSlice'

export const reviewApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getReviews: builder.query({
      query: (restaurantId) => `/reviews?restaurant=${restaurantId}`,
      providesTags: ['Review']
    }),
    createReview: builder.mutation({
      query: (reviewData) => ({
        url: '/reviews',
        method: 'POST',
        body: reviewData
      }),
      invalidatesTags: ['Review']
    }),
  })
})

export const {
  useGetReviewsQuery,
  useCreateReviewMutation
} = reviewApiSlice
