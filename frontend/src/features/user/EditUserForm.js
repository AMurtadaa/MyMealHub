import { useState } from 'react';
import { useUpdateUserMutation } from '../user/userApiSlice';

const EditUserForm = ({ user }) => {
  const [updateUser] = useUpdateUserMutation();

  const [username, setUsername] = useState(user.username);
  const [role, setRole] = useState(user.role);
  const [email, setEmail] = useState(user.email || '');
  const [phone, setPhone] = useState(user.phone || '');
  const [address, setAddress] = useState(user.address || '');


  const handleSubmit = async (e) => {
    e.preventDefault();
    await updateUser({
    id: user.id,
    username,
    role,
    email,
    phone,
    address,
    });
    alert('User updated!');
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-4 max-w-md mx-auto">
      <div>
        <label className="block mb-1">Username</label>
        <input
          value={username}
          onChange={(e) => setUsername(e.target.value)}
          className="border p-2 w-full"
        />
      </div>
      <div>
        <label className="block mb-1">Role</label>
        <select
          value={role}
          onChange={(e) => setRole(e.target.value)}
          className="border p-2 w-full"
        >
          <option value="Customer">Customer</option>
          <option value="Admin">Admin</option>
        </select>
      </div>
      <div>
        <label className="block mb-1">Email</label>
        <input
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="border p-2 w-full"
            type="email"
        />
        </div>

        <div>
        <label className="block mb-1">Phone</label>
        <input
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="border p-2 w-full"
            type="tel"
        />
        </div>

        <div>
        <label className="block mb-1">Address</label>
        <input
            value={address}
            onChange={(e) => setAddress(e.target.value)}
            className="border p-2 w-full"
            type="text"
        />
        </div>
      <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">
        Save Changes
      </button>
    </form>
  );
};

export default EditUserForm;
