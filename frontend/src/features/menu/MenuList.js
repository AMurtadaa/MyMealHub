import {
  useGetMenuItemsByRestaurantQuery,
  useDeleteMenuItemMutation
} from './menuApiSlice'

const restaurantId = '682e0a889697d56f68f13623' // Replace with dynamic ID in future

const MenuList = ({ onEdit }) => {
  const {
    data: items = [],
    isLoading,
    isError,
    error
  } = useGetMenuItemsByRestaurantQuery(restaurantId)

  const [deleteMenuItem, { isLoading: isDeleting }] = useDeleteMenuItemMutation()

  const handleDelete = async (id) => {
    const confirmDelete = window.confirm('Are you sure you want to delete this item?')
    if (!confirmDelete) return

    try {
      await deleteMenuItem(id).unwrap()
      console.log('Deleted successfully')
    } catch (err) {
      console.error('Delete failed:', err)
    }
  }

  if (isLoading) return <p>Loading menu...</p>
  if (isError) return <p>Error loading menu: {error?.data?.message || error?.error}</p>

  return (
    <div className="mt-6">
      <h3 className="text-xl font-semibold mb-2">Your Menu Items</h3>
      {items.length === 0 ? (
        <p>No items yet.</p>
      ) : (
        <ul className="grid gap-4">
          {items.map(item => (
            <li
              key={item._id}
              className="bg-white p-4 rounded shadow flex justify-between items-center"
            >
              <div>
                <h4 className="text-lg font-bold">{item.name}</h4>
                <p className="text-sm text-gray-600">{item.description}</p>
                <p className="text-sm text-gray-800">${item.price}</p>
              </div>
              <div className="flex gap-2">
                <button
                  onClick={() => onEdit(item)}
                  className="bg-yellow-500 text-white px-3 py-1 rounded hover:bg-yellow-600"
                >
                  Edit
                </button>
                <button
                  onClick={() => handleDelete(item._id)}
                  className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600"
                  disabled={isDeleting}
                >
                  {isDeleting ? 'Deleting...' : 'Delete'}
                </button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </div>
  )
}

export default MenuList
