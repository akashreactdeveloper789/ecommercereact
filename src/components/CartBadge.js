import { useSelector } from "react-redux";

const CartBadge=()=>{
    const cartitems=useSelector(state=>state.cart.items);
    const totalQty=cartitems.reduce((sum,item)=>sum+item.quantity,0);
    

    return(
        <div style={{background:'black',color:'white',padding:5}}>
            cart items: {totalQty}
        </div>
    );
};

export default CartBadge;
