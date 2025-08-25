import { apiSlice } from '../../app/api/apiSlice';

export const orderApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getMyOrders: builder.query({
      query: (userId) => `/api/orders/my?user=${userId}`,
      providesTags: ['Order']
    }),
    placeOrder: builder.mutation({
      query: (orderData) => ({
        url: '/api/orders',
        method: 'POST',
        body: orderData
      }),
      invalidatesTags: ['Order', 'Cart']
    }),
    getOrdersByRestaurant: builder.query({
      query: () => `/api/orders/restaurant`,
      providesTags: ['Order']
    }),
    updateOrderStatus: builder.mutation({
      query: ({ id, status }) => ({
        url: `/api/orders/${id}/status`,
        method: 'PATCH',
        body: { status }
      }),
      invalidatesTags: ['Order']
    })
  })
});

export const {
  useGetMyOrdersQuery,
  useGetOrdersByRestaurantQuery,
  usePlaceOrderMutation,
  useUpdateOrderStatusMutation
} = orderApiSlice;
