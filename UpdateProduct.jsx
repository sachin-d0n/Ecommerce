
import React, { useEffect, useState } from 'react'
import{Button,   Grid,   Paper, TextField, Typography} from "@mui/material"
import { Navigate, useNavigate, useParams } from 'react-router-dom'
import axios from 'axios'
const UpdateProduct = () => {
 let paperStyle={
    width:400,
    margin:"20px auto",
    padding:"20px"
  }
let [UpdateProduct,setUpdateProduct]=useState(null)

let {id}=useParams()

let navigate=useNavigate()

useEffect(()=>{
    axios.get(`http://localhost:4000/products/${id}`)
    .then( res=>setUpdateProduct(res.data))
},[])


let handleChange=(e)=>{
let{value,name}=e.target
let fieldName=name.split("rating.")[1]
if(name.includes("rating.")){
  setUpdateProduct({
    ...UpdateProduct,rating:{
      ...UpdateProduct.rating,
      [fieldName]:value
    }
  })
}
else{
  setUpdateProduct({
  ...UpdateProduct,
  [name] : value
})
}

}

let handleUpdate=(e)=>{
e.preventDefault() 
fetch(`http://localhost:4000/products/${id}`,{
  method:"PUT",
  headers:{
    "Content-Type":"application/json"
},
body:JSON.stringify(UpdateProduct)
})
.then(()=>{
  alert("Saved Successfully")
  navigate("/product")
})
}
if(UpdateProduct!==null){
   return(
    <Paper elevation={20} style={paperStyle} >
        <Typography variant='h5' textAlign="center" > Update Product</Typography>
    <Grid component="form" style={{display:"grid",gap:"20px"}} onSubmit={handleUpdate} >
                <TextField name="title" value={UpdateProduct.title}  label="Title" variant="outlined" fullWidth 
                onChange={handleChange} />
                 <TextField name="category" value={UpdateProduct.category}  label="Category" variant="outlined" fullWidth 
                 onChange={handleChange} />
        
        <Grid container spacing={2} >
               <Grid size={6} >
                   <TextField name="rating.rate" value={UpdateProduct.rating.rate} label="Rate"  type='number' variant="outlined" 
                   onChange={handleChange}  />
               </Grid>

               <Grid size={6} >
                   <TextField name="rating.count" value={UpdateProduct.rating.count}  label="Count"  type='number' variant="outlined" 
                   onChange={handleChange} />
               </Grid>
        </Grid>
        <Button type='submit' variant="contained" color='success' fullWidth>Save</Button>
    </Grid>
    </Paper>

   )
}
else{
    <div>Loading...</div>
}
}

export default UpdateProduct