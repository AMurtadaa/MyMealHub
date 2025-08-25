// src/features/menu/menuApiSlice.js
import { apiSlice } from '../../app/api/apiSlice';

export const menuApiSlice = apiSlice.injectEndpoints({
  endpoints: builder => ({
    getMenuItemsByRestaurant: builder.query({
      query: (restaurantId) => `/menu?restaurant=${restaurantId}`,
      providesTags: ['Menu']
    }),

    getMenuItemById: builder.query({
      query: (id) => `/menu/${id}`
    }),

    createMenuItem: builder.mutation({
      query: (newItem) => ({
        url: '/menu',
        method: 'POST',
        body: newItem
      }),
      invalidatesTags: ['Menu']
    }),

    updateMenuItem: builder.mutation({
      query: ({ id, ...updatedItem }) => ({
        url: `/menu/${id}`,
        method: 'PUT',
        body: updatedItem
      }),
      invalidatesTags: ['Menu']
    }),

    deleteMenuItem: builder.mutation({
      query: (id) => ({
        url: `/menu/${id}`,
        method: 'DELETE'
      }),
      invalidatesTags: ['Menu']
    }),
  })
});

export const {
  useGetMenuItemsByRestaurantQuery,
  useGetMenuItemByIdQuery,
  useCreateMenuItemMutation,
  useUpdateMenuItemMutation,
  useDeleteMenuItemMutation
} = menuApiSlice;
