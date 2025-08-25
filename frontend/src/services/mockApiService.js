const mockRestaurants = [
  {
    _id: '1',
    name: 'Mama Put',
    cuisineType: 'Nigerian',
    address: 'Lagos',
    phone: '08123456789',
    rating: 4.5,
    description: 'Delicious homemade meals',
    imageURL: 'https://source.unsplash.com/400x300/?nigerian-food'
  },
  {
    _id: '2',
    name: 'Burger House',
    cuisineType: 'American',
    address: 'Lekki',
    phone: '08098765432',
    rating: 4.0,
    description: 'Juicy burgers and fries',
    imageURL: 'https://source.unsplash.com/400x300/?burger'
  }
];

const mockApiService = {
  getAllRestaurants: async () => mockRestaurants,

  getRestaurantById: async (id) => {
    return mockRestaurants.find(r => r._id === id);
  },

  getMenuItemsByRestaurantId: async (id) => [
    { _id: 'm1', name: 'Jollof Rice', price: 10, restaurant: id },
    { _id: 'm2', name: 'Moi Moi', price: 5, restaurant: id },
  ],

  getReviewsByRestaurantId: async (id) => [
    { _id: 'r1', reviewer: 'Tunde', comment: 'Great food!', rating: 5 },
    { _id: 'r2', reviewer: 'Ada', comment: 'Delicious!', rating: 4 }
  ],

  getMyOrders: async () => {
    return [
      {
        _id: 'o1',
        restaurantName: 'Mama Put',
        totalPrice: 24.99,
        items: [
          { name: 'Jollof Rice', quantity: 1, price: 10.99 },
          { name: 'Moi Moi', quantity: 2, price: 7.00 }
        ],
        date: '2024-05-22T10:00:00Z'
      },
      {
        _id: 'o2',
        restaurantName: 'Burger House',
        totalPrice: 15.50,
        items: [
          { name: 'Beef Burger', quantity: 1, price: 9.00 },
          { name: 'Fries', quantity: 1, price: 6.50 }
        ],
        date: '2024-05-20T16:30:00Z'
      }
    ];
  }
};

export default mockApiService;