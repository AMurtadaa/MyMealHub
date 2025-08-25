import React from 'react';
import { useSelector } from 'react-redux';
import { useGetUsersQuery, selectAllUsers } from './userApiSlice';

const UserList = () => {
  // Trigger the API query to populate the store
  const {
    isLoading,
    isSuccess,
    isError,
    error
  } = useGetUsersQuery();

  // Pull the array of user objects from the normalized slice
  const users = useSelector(selectAllUsers);

  if (isLoading) return <p>Loading users...</p>;
  if (isError) return <p>Error: {error?.data?.message || 'Failed to load users'}</p>;

  return (
    <section className="p-4">
      <h2 className="text-xl font-bold mb-4">User List</h2>

      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <table className="table-auto w-full border border-collapse border-gray-300">
          <thead>
            <tr className="bg-gray-100 text-left">
              <th className="px-4 py-2 border">id</th>
              <th className="px-4 py-2 border">Username</th>
              <th className="px-4 py-2 border">Email</th>
              <th className="px-4 py-2 border">Role</th>
            </tr>
          </thead>
          <tbody>
            {users.map(user => (
              <tr key={user.id} className="border-t">
                <td className="px-4 py-2 border">{user.id}</td>
                <td className="px-4 py-2 border">{user.username}</td>
                <td className="px-4 py-2 border">{user.email}</td>
                <td className="px-4 py-2 border">{user.role}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </section>
  );
};

export default UserList;
