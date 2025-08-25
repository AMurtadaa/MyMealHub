import { useParams } from 'react-router-dom';
import { useSelector } from 'react-redux';
import { useGetUsersQuery, selectUserById } from '../user/userApiSlice';
import EditUserForm from './EditUserForm';

const EditUser = () => {
  const { id } = useParams();
  const { data: users, isLoading, isSuccess } = useGetUsersQuery();

  const user = useSelector(state => selectUserById(state, id));

  if (isLoading) return <p>Loading...</p>;
  if (!user) return <p className="text-center text-red-500">User not found</p>;

  return (
    <section className="p-4">
      <h2 className="text-xl font-bold mb-4">Edit User</h2>
      <EditUserForm user={user} />
    </section>
  );
};

export default EditUser;
