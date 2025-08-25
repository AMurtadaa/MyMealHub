import React from 'react';
import NewUserForm from './NewUserForm';

const NewUser = () => {
  return (
    <section className="p-4">
      <h2 className="text-xl font-bold mb-4">Create New User</h2>
      <NewUserForm />
    </section>
  );
};

export default NewUser;
