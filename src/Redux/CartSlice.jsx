import { createSlice } from "@reduxjs/toolkit";

const initialState = {
    products:[],
    totalQuantity:0,
    totalPrice:0,
  
}


const cartSlice = createSlice({
    name:'cart',
    initialState,
    reducers:{
    //     addToCart(state,action){
    //  const newItem = action.payload;
    //  const itemIndex = state.products.find((item)=>{item.id === newItem.id})
    //  if(itemIndex){
    //     itemIndex.quantity++;
    //     itemIndex.totalPrice++;
    //  }else{
    //     state.products.push({
    //         id: newItem.id,
    //         name: newItem.name,
    //         price : newItem.new_price,
    //         quantity:1,
    //         totalPrice:newItem.new_price,
    //         image: newItem.image
    //     })
    //  }
    //  state.totalPrice += newItem.new_price;
    //  state.totalQuantity++;
     
            
        // },
        addToCart(state, action) {
  const newItem = action.payload;

  // Find existing cart item by id
  const existingItem = state.products.find(item => item.id === newItem.id);

  if (existingItem) {
    existingItem.quantity += 1;
    existingItem.totalPrice += newItem.new_price; // add price, not 1
  } else {
    state.products.push({
      id: newItem.id,
      name: newItem.name,
      price: newItem.new_price,
      quantity: 1,
      totalPrice: newItem.new_price,
      image: newItem.image
    });
  }

  // Update cart totals
  state.totalPrice += newItem.new_price;
  state.totalQuantity += 1;
},

        removeFromCart(state,action){
     const id = action.payload;
     const findItem = state.products.find((item)=>item.id === id)
      if(findItem){
        state.totalPrice -= findItem.totalPrice
       state.totalQuantity -= findItem.quantity
       state.products = state.products.filter(item => item.id !== id)
      }
        },

       incrementProduct(state,action){
        const id = action.payload;
     const findItem = state.products.find((item)=>item.id === id)
     
       if(findItem){
         findItem.totalPrice += findItem.price;
        findItem.quantity++;
        state.totalQuantity++;
        state.totalPrice += findItem.price
       
     }
       },

       decrementProduct(state,action){
        const id = action.payload;
     const findItem = state.products.find((item)=>item.id === id)
     if(findItem.quantity > 1){
       if(findItem){
         findItem.totalPrice -= findItem.price;
        findItem.quantity--;
        state.totalQuantity--;
        state.totalPrice -= findItem.price
       }
     }
       },
     
    }

   
})

export const {addToCart,removeFromCart ,incrementProduct,decrementProduct} = cartSlice.actions
export default cartSlice.reducer