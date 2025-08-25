import { useState } from 'react'
import MenuList from './MenuList'
import MenuForm from './MenuForm'

const MenuManagementPage = () => {
  const [editingItem, setEditingItem] = useState(null)

  const handleEdit = (item) => {
    setEditingItem(item)
  }

  const handleFormSuccess = () => {
    setEditingItem(null)
    // MenuList will re-fetch automatically due to RTK Query cache tags
  }

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4">Menu Management</h2>

      {/* Menu Form */}
      <MenuForm
        initialData={editingItem}
        onFinish={handleFormSuccess}
      />

      {/* Menu List */}
      <MenuList onEdit={handleEdit} />
    </div>
  )
}

export default MenuManagementPage
