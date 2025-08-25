import { useState } from 'react';
import { useUpdateRestaurantMutation, useUpdateRestaurantPasswordMutation } from './restaurantApiSlice';

const EditRestaurantForm = ({ restaurant }) => {
  // Ensuring default values in case restaurant is undefined
  const initialData = restaurant || {
    name: '',
    email: '',
    address: '',
    phone: '',
    cuisineType: '',
    description: '',
    imageURL: ''
  };

  const [formData, setFormData] = useState(initialData);
  const [showPasswordForm, setShowPasswordForm] = useState(false);
  const [passwordData, setPasswordData] = useState({ currentPassword: '', newPassword: '' });
  const [updateRestaurant] = useUpdateRestaurantMutation();
  const [updatePassword, { isLoading }] = useUpdateRestaurantPasswordMutation();
  const [passwordMessage, setPasswordMessage] = useState(null);

  // Handle form input changes
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Handle restaurant update submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await updateRestaurant(formData).unwrap();
      alert('Updated successfully!');
    } catch (err) {
      console.error(err);
      alert(err?.data?.message || 'Update failed');
    }
  };

  // Handle password input changes
  const handlePasswordChange = (e) => {
    setPasswordData({ ...passwordData, [e.target.name]: e.target.value });
  };

  // Handle password update submission
  const handlePasswordSubmit = async (e) => {
    e.preventDefault();
    if (!restaurant?._id) {
      setPasswordMessage('Error: No restaurant ID found.');
      return;
    }

    try {
      await updatePassword({ id: restaurant._id, ...passwordData }).unwrap();
      setPasswordMessage('Password updated successfully');
      setPasswordData({ currentPassword: '', newPassword: '' });
    } catch (err) {
      setPasswordMessage(err?.data?.message || 'Failed to update password');
    }
  };

  return (
    <div className="bg-white p-6 rounded shadow-md space-y-4">
      <h2 className="text-xl font-bold mb-4">Edit Restaurant Details</h2>

      {/* Restaurant Info Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block mb-1 font-medium">Name</label>
          <input
            name="name"
            value={formData.name}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Email</label>
          <input
            name="email"
            value={formData.email}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Address</label>
          <input
            name="address"
            value={formData.address}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Phone</label>
          <input
            name="phone"
            value={formData.phone}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Cuisine Type</label>
          <input
            name="cuisineType"
            value={formData.cuisineType}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Description</label>
          <textarea
            name="description"
            value={formData.description}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <div>
          <label className="block mb-1 font-medium">Image URL</label>
          <input
            name="imageURL"
            value={formData.imageURL}
            onChange={handleChange}
            className="w-full border px-3 py-2 rounded"
          />
        </div>

        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700"
        >
          Update
        </button>
      </form>

      {/* Password Change Section */}
      <div className="mt-4">
        <button
          type="button"
          onClick={() => setShowPasswordForm(!showPasswordForm)}
          className="text-sm text-blue-600 hover:underline"
        >
          {showPasswordForm ? 'Cancel' : 'Change Password'}
        </button>
      </div>

      {showPasswordForm && (
        <form onSubmit={handlePasswordSubmit} className="space-y-4 mt-4">
          {passwordMessage && <p className="text-sm text-red-600">{passwordMessage}</p>}
          <div>
            <label className="block font-medium">Current Password</label>
            <input
              type="password"
              name="currentPassword"
              value={passwordData.currentPassword}
              onChange={handlePasswordChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>
          <div>
            <label className="block font-medium">New Password</label>
            <input
              type="password"
              name="newPassword"
              value={passwordData.newPassword}
              onChange={handlePasswordChange}
              className="w-full border px-3 py-2 rounded"
              required
            />
          </div>
          <button
            type="submit"
            className="bg-green-600 text-white px-4 py-2 rounded"
            disabled={isLoading}
          >
            {isLoading ? 'Updating...' : 'Update Password'}
          </button>
        </form>
      )}
    </div>
  );
};

export default EditRestaurantForm;
