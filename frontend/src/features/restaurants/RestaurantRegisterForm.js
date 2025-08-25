import { useState } from 'react'
import { useRegisterRestaurantMutation } from '../../features/restaurants/restaurantApiSlice'
import { useNavigate } from 'react-router-dom'

const RestaurantRegisterForm = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    address: '',
    phone: '',
    cuisineType: '',
    description: '',
    imageURL: '',
    locationLat: '',
    locationLng: ''
  })
  const [passwordStrength, setPasswordStrength] = useState('')
  const [message, setMessage] = useState('')

  const [registerRestaurant] = useRegisterRestaurantMutation()
  const navigate = useNavigate()

  const handleChange = (e) => {
    const { name, value } = e.target
    setFormData({ ...formData, [name]: value })

    if (name === 'password') {
      const val = value
      if (/^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&]).{8,}$/.test(val)) setPasswordStrength('strong')
      else if (val.length >= 6) setPasswordStrength('medium')
      else setPasswordStrength('weak')
    }
  }

  const handleSubmit = async (e) => {
    e.preventDefault()
    setMessage('Submitting...')

    const payload = {
      ...formData,
      location: {
        type: 'Point',
        coordinates: [parseFloat(formData.locationLng), parseFloat(formData.locationLat)]
      }
    }

    try {
      await registerRestaurant(payload).unwrap()
      setMessage('Restaurant registered successfully!')
      localStorage.setItem('restaurantEmail', formData.email)
      navigate('/restaurant-dashboard')
    } catch (error) {
      setMessage('Registration failed.')
      console.error(error)
    }
  }

  return (
    <div className="bg-white p-8 rounded shadow-lg w-full max-w-lg mx-auto mt-10">
      <h2 className="text-2xl font-bold text-center mb-6">Register Your Restaurant</h2>
      <form onSubmit={handleSubmit} className="space-y-4">
        <input type="text" name="name" placeholder="Restaurant Name" value={formData.name} onChange={handleChange} required className="w-full p-2 border rounded" />
        <input type="email" name="email" placeholder="Email" value={formData.email} onChange={handleChange} required className="w-full p-2 border rounded" />
        <input type="password" name="password" placeholder="Password" value={formData.password} onChange={handleChange} required className="w-full p-2 border rounded" />
        <div className="h-1 rounded bg-gray-200">
          <div className={`h-1 rounded ${passwordStrength === 'strong' ? 'bg-green-500 w-full' : passwordStrength === 'medium' ? 'bg-yellow-400 w-2/3' : passwordStrength === 'weak' ? 'bg-red-500 w-1/3' : ''}`}></div>
        </div>
        <input type="text" name="address" placeholder="Address" value={formData.address} onChange={handleChange} required className="w-full p-2 border rounded" />
        <div className="flex gap-4">
          <input type="number" name="locationLat" step="any" placeholder="Latitude" value={formData.locationLat} onChange={handleChange} required className="w-1/2 p-2 border rounded" />
          <input type="number" name="locationLng" step="any" placeholder="Longitude" value={formData.locationLng} onChange={handleChange} required className="w-1/2 p-2 border rounded" />
        </div>
        <input type="text" name="phone" placeholder="Phone Number" value={formData.phone} onChange={handleChange} required className="w-full p-2 border rounded" />
        <input type="text" name="cuisineType" placeholder="Cuisine Type" value={formData.cuisineType} onChange={handleChange} required className="w-full p-2 border rounded" />
        <textarea name="description" rows="3" placeholder="Description" value={formData.description} onChange={handleChange} className="w-full p-2 border rounded"></textarea>
        <input type="url" name="imageURL" placeholder="Image URL" value={formData.imageURL} onChange={handleChange} className="w-full p-2 border rounded" />

        <button type="submit" className="w-full bg-green-600 text-white py-2 rounded hover:bg-green-700 transition">Register</button>
        {message && <p className="text-center text-sm mt-4">{message}</p>}
      </form>
    </div>
  )
}

export default RestaurantRegisterForm
