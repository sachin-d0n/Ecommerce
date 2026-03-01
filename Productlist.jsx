import React, { useEffect, useState } from 'react'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import {LifeLine} from 'react-loading-indicators'
import useFetch from './custom-hook/useFetch';
import { MdOutlineShoppingCart } from "react-icons/md"
import { FaRegEdit } from "react-icons/fa";
import { AiFillDelete } from "react-icons/ai";
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import Swal from 'sweetalert2'
import {useDispatch,useSelector} from 'react-redux'
import {addItem} from '../store/cartSlice'

const Productlist = () => {
  // let[products,setproducts]= useState([])
  // let[error,seterror]=useState("")
  // let[isloading,setisloading]=useState(true)
  // useEffect(()=>{
  //   fetch("http://localhost:4000/products",{method:"GET"})
  //   .then((response)=>{
  //     if(response.ok){
  //       return response.json();
  //     }
  //     else{
  //       throw new Error("Search Proper Data")
  //     }
  //     })
  //   .then((data)=>{setproducts(data)})
  //   .catch((error)=>{seterror(error.message)})
  //   .finally(()=>{setisloading(false)})
  // },[])

let navigate=  useNavigate()
let {products,error,isloading,setproducts}=useFetch("http://localhost:4000/products")

let handleDelete=(id)=>{
axios.delete(`http://localhost:4000/products/${id}`)
.then(()=>{
  Swal.fire({
  title: "Are you sure?",
  text: "You won't be able to revert this!",
  icon: "warning",
  showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, delete it!"
}).then((result) => {
  if (result.isConfirmed) {
    Swal.fire({
      title: "Deleted!",
      text: "Your file has been deleted.",
      icon: "success"
    });
  }
});

let newProductList=products.filter(product=>product.id!==id)
setproducts(newProductList)
})
}

let dispatch=useDispatch()

let cartState=useSelector((state)=>{return state.cart })

let addItemToCard=(product)=>{

let checkProduct=cartState.some(cartProduct=>cartProduct.id===product.id)

if(!checkProduct){
  dispatch(addItem(product))
   Swal.fire({
  title: "Success",
  text: "Product Added Successfully",
  icon: "Success",
showCancelButton: true,
  confirmButtonColor: "#3085d6",
  cancelButtonColor: "#d33",
  confirmButtonText: "Yes, Add it!"

})
}
else{
    Swal.fire({
  title: "Oops",
  text: "Product Added Successfully",
  icon: "error",
  footer:"<p>Add some other Product </p>"
})
}



}

  if(isloading){
    return( <div>
      <center>
        <h1><LifeLine color="#32cd32" size="large" text="Loading"  textColor="" /></h1>
      </center>
      
    </div>)
   
  }
  return (
    <div>
      <article>
        <span>To create new product</span>
        <Button onClick={()=>navigate("/newProduct")}>Click me</Button>
      </article>
      <h1>Product List</h1>
      {products.length!== 0 &&(
<section className='products'>
        {
          products.map(product=>(
              
    <Card key={product.id} style={{ width: '18rem' }} className='product' >
    <center>
       <Card.Img variant="top" src={product.image}  style={{ width: '9rem',height:'12rem' }}/>
    </center>
     
      <Card.Body>
        <Card.Title>{product.title}</Card.Title>
        <Card.Text >
         ${product.price}
        </Card.Text >
        
      </Card.Body>
      <Card.Footer style={{display:"flex",justifyContent:"space-evenly",alignItems:"center"}}>
 
        <Button variant="primary" onClick={()=>addItemToCard(product)} ><MdOutlineShoppingCart /></Button>
       <Button variant='secondary' 
       onClick={()=>{navigate(`/update/${product.id}`)}}>
        <FaRegEdit /></Button>
        <Button variant='danger' onClick={()=>handleDelete(product.id)} ><AiFillDelete /></Button>
      </Card.Footer>
    </Card>

          ))
        }
      </section>)
      }
      
      {
        error && <p>{error}</p>
      }
    </div>
  )
}

export default Productlist