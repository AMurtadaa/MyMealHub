import { useState, useEffect } from 'react'
import {
  useCreateMenuItemMutation,
  useUpdateMenuItemMutation
} from './menuApiSlice'

const restaurantId = '682e0a889697d56f68f13623' // You can replace this later with dynamic logic

const MenuForm = ({ initialData, onFinish }) => {
  const [formData, setFormData] = useState({
    name: '',
    description: '',
    price: ''
  })

  const [createMenuItem, { isLoading: creating, error: createError }] = useCreateMenuItemMutation()
  const [updateMenuItem, { isLoading: updating, error: updateError }] = useUpdateMenuItemMutation()

  useEffect(() => {
    if (initialData) {
      setFormData({
        name: initialData.name,
        description: initialData.description,
        price: parseFloat(initialData.price).toFixed(2)
      })
    } else {
      setFormData({ name: '', description: '', price: '' })
    }
  }, [initialData])

  const handleChange = e => {
    const { name, value } = e.target
    setFormData(prev => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async e => {
    e.preventDefault()
    const payload = {
      ...formData,
      price: parseFloat(parseFloat(formData.price).toFixed(2)),
      restaurant: restaurantId
    }

    try {
      if (initialData) {
        await updateMenuItem({ id: initialData._id, ...payload }).unwrap()
      } else {
        await createMenuItem(payload).unwrap()
        setFormData({ name: '', description: '', price: '' }) // Reset form
      }
      onFinish() // Trigger parent handler
    } catch (err) {
      console.error('Submit failed:', err)
    }
  }

  const isSubmitting = creating || updating
  const error = createError || updateError

  return (
    <form onSubmit={handleSubmit} className="bg-white p-6 rounded shadow">
      <h3 className="text-xl font-bold mb-4">
        {initialData ? 'Edit Menu Item' : 'Add New Menu Item'}
      </h3>

      <div className="mb-4">
        <label className="block font-medium">Name</label>
        <input
          type="text"
          name="name"
          className="border p-2 w-full rounded"
          value={formData.name}
          onChange={handleChange}
          required
        />
      </div>

      <div className="mb-4">
        <label className="block font-medium">Description</label>
        <textarea
          name="description"
          className="border p-2 w-full rounded"
          value={formData.description}
          onChange={handleChange}
          required
        ></textarea>
      </div>

      <div className="mb-4">
        <label className="block font-medium">Price ($)</label>
        <input
          type="number"
          name="price"
          step = "0.01"
          className="border p-2 w-full rounded"
          value={formData.price}
          onChange={handleChange}
          required
        />
      </div>

      {error && (
        <p className="text-red-500 text-sm mb-4">
          {error?.data?.message || 'Something went wrong'}
        </p>
      )}

      <button
        type="submit"
        disabled={isSubmitting}
        className="bg-green-600 text-white px-4 py-2 rounded hover:bg-green-700"
      >
        {isSubmitting
          ? initialData
            ? 'Updating...'
            : 'Submitting...'
          : initialData
          ? 'Update Item'
          : 'Add Item'}
      </button>
    </form>
  )
}

export default MenuForm