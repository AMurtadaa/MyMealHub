import { apiSlice } from '../../app/api/apiSlice';

export const cartApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getCart: builder.query({
      query: () => `/cart`,
      providesTags: ['Cart']
    }),
    addToCart: builder.mutation({
      query: newItem => ({
        url: '/cart',
        method: 'POST',
        body: newItem
      }),
      invalidatesTags: ['Cart']
    }),
    updateCartItem: builder.mutation({
      query: ({ itemId, quantity }) => ({
        url: `/cart/${itemId}`,
        method: 'PATCH',
        body: { quantity }
      }),
      invalidatesTags: ['Cart']
    }),
    removeFromCart: builder.mutation({
      query: itemId => ({
        url: `/cart/${itemId}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Cart']
    }),
    clearCart: builder.mutation({
      query: () => ({
        url: '/cart',
        method: 'DELETE'
      }),
      invalidatesTags: ['Cart']
    })
  })
});

export const {
  useGetCartQuery,
  useAddToCartMutation,
  useUpdateCartItemMutation,
  useRemoveFromCartMutation,
  useClearCartMutation
} = cartApiSlice;
