import { apiSlice } from '../../app/api/apiSlice';

export const restaurantApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getAllRestaurants: builder.query({
      query: () => '/restaurant/all',
      providesTags: ['Restaurant']
    }),

    getRestaurantById: builder.query({
      query: (id) => `/restaurant/${id}`,
      providesTags: (result, error, id) => [{ type: 'Restaurant', id }]
    }),

    registerRestaurant: builder.mutation({
      query: (data) => ({
        url: '/restaurant/register',
        method: 'POST',
        body: data
      }),
      invalidatesTags: ['Restaurant']
    }),

    updateRestaurant: builder.mutation({
      query: (restaurant) => ({
        url: `/restaurant/${restaurant._id}`,
        method: 'PATCH',
        body: restaurant
      }),
      invalidatesTags: ['Restaurant']
    }),


    deleteRestaurant: builder.mutation({
      query: (id) => ({
        url: `/restaurant/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: (result, error, id) => [
        { type: 'Restaurant', id }
      ]
    }),
    updateRestaurantPassword: builder.mutation({
      query: ({ id, currentPassword, newPassword }) => ({
        url: `/api/restaurants/${id}/password`,
        method: 'PATCH',
        body: { currentPassword, newPassword }
      }),
      invalidatesTags: ['Restaurant']
    }),

  })
});

export const {
  useGetAllRestaurantsQuery,
  useGetRestaurantByIdQuery,
  useRegisterRestaurantMutation,
  useUpdateRestaurantMutation,
  useDeleteRestaurantMutation,
  useUpdateRestaurantPasswordMutation
} = restaurantApiSlice;