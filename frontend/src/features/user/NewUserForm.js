import React, { useState } from 'react';
import { useAddNewUserMutation } from '../user/userApiSlice';

const NewUserForm = () => {
  const [addNewUser] = useAddNewUserMutation();
  const [formData, setFormData] = useState({
    username: '',
    email: '',
    password: '',
    role: 'Customer',
    address: '',
    phone: ''
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    await addNewUser(formData);
    // alert('New user added');
    setFormData({
      username: '',
      email: '',
      password: '',
      role: 'Customer',
      address: '',
      phone: ''
    });
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      {['username', 'email', 'password', 'address', 'phone'].map(field => (
        <div key={field}>
          <label className="block mb-1 capitalize">{field}</label>
          <input
            type={field === 'password' ? 'password' : 'text'}
            name={field}
            value={formData[field]}
            onChange={handleChange}
            className="border p-2 w-full"
          />
        </div>
      ))}
      <div>
        <label className="block mb-1">Role</label>
        <select
          name="role"
          value={formData.role}
          onChange={handleChange}
          className="border p-2 w-full"
        >
          <option value="Customer">Customer</option>
          <option value="Admin">Admin</option>
        </select>
      </div>
      <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Add User</button>
    </form>
  );
};

export default NewUserForm;
