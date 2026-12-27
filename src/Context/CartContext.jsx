import { createContext, useState } from "react"
import { food_list } from "../assets/frontend_assets/assets"


export const CartContextData=createContext(null)

const CartContext = ({children}) => {
    const [cartItems,setCartItems]=useState({})

    //{101: 1},{102:1}
    //function to add the item and also increase the quantity
    const addToCart = (itemId) =>{
        // console.log(itemId);
        // setCartItems({...cartItems,[itemId]:1})
        setCartItems({...cartItems,[itemId]:(cartItems[itemId] || 0) +1}) //0 means item is not present , se aage wala value check 
    }

    //function to decrease the quantity
    const decreaseQuantity =(itemId) =>{
        setCartItems((prev)=>{
            const updatedCart ={...prev}
            //if quantity is >1 then decrease the value by 1 

            if(updatedCart[itemId]>1){
                updatedCart[itemId]-=1
            }
            // else if quantity is 1 then delete the item
            else{
                delete updatedCart[itemId]
            }
            return updatedCart
        })
    }

    //Function to remove the item from cart
    const removeFromCart = (itemId) => {
      const updatedCart={...prev}
      delete updatedCart[itemId] 
      return updatedCart
    
    }

    //total items present in the cart
     const totalItems=Object.values(cartItems).reduce((acc,ele)=>{
            return acc+ele
        },0) //[3,1]
    console.log(cartItems);
    console.log(totalItems);

    //Total quantity 
    const totalQuantity=food_list.reduce((total,item)=>{
       return total + (item.price *(cartItems[item.id] || 0))
        
    },0)
    console.log(totalQuantity);
    console.log(cartItems);
 
  return (
    <CartContextData.Provider value={{cartItems,addToCart,totalItems,removeFromCart,decreaseQuantity,totalQuantity}}>
        {children}
    </CartContextData.Provider>  
    )
}
export default CartContext