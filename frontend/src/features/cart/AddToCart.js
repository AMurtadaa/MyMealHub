import { useAddToCartMutation } from "./cartApiSlice";
import { useState, useEffect } from "react";

const AddToCart = ({itemId}) => {
    const [showSuccess, setShowSuccess] = useState(false);
    const [quantity, setQuantity] = useState(1)
    const [addToCart, { isLoading, isError, isSuccess, error }] = useAddToCartMutation()
    const handleAdd = async() => {
        try{
            await addToCart({menuItem: itemId, quantity}).unwrap()
            // alert('Item added to cart')
        } catch(err){
            console.error('Failed to add to cart:', err)
        }
    }
    useEffect(() => {
        if (isSuccess) {
            setShowSuccess(true);

            const timer = setTimeout(() => {
            setShowSuccess(false);
            }, 3000); 

            return () => clearTimeout(timer); // cleanup
        }
        }, [isSuccess]);
  return (
    <div>
      <input
        type="number"
        value={quantity}
        onChange={(e) => setQuantity(Number(e.target.value))}
        min="1"
      />
      <button onClick={handleAdd} disabled={isLoading}>
        Add to Cart
      </button>
      {isError && <p>Error: {error?.data?.message}</p>}
      {showSuccess && <p className="text-green-600">Added successfully!</p>}
    </div>
  )
}
export default AddToCart
