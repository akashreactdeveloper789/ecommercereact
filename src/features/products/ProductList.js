import React,{useEffect} from "react";
import { useDispatch,useSelector } from "react-redux";
import { fetchProducts } from "./ProductSlice";
import ProductCard from "../../components/Productcard";

const ProductList=()=>{
    const dispatch=useDispatch();
    const{items,loading,error}=useSelector((state)=>state.products);

    useEffect(()=>{
        dispatch(fetchProducts());
    },[dispatch]);

    if (loading) return<p>Loading....</p>
    if(error)return<p>error:{error}</p>

  return(
    <div style={{display:"flex",flexWrap:'wrap',gap:'20px'}}>
        {items && items.map((product)=>{
            return <ProductCard key={product.id} product={product}/>;
        })}
    </div>
  );
};

export default ProductList;
