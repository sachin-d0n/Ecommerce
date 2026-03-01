import React from 'react'
import { useDispatch, useSelector } from 'react-redux'
import Button from 'react-bootstrap/Button';
import Card from 'react-bootstrap/Card';
import { MdOutlineShoppingCart } from "react-icons/md"
import { AiFillDelete } from "react-icons/ai";

const Wishlist = () => {

  let cartProducts = useSelector((state) => state.cart)
  let dispatch = useDispatch()

  const handleDelete = (id) => {
    dispatch({ type: "REMOVE_FROM_CART", payload: id })
  }

  return (
    <div>
      {cartProducts.length !== 0 ? (
        <section className='products'>
          {
            cartProducts.map(product => (
              <Card key={product.id} style={{ width: '18rem' }} className='product'>
                <center>
                  <Card.Img 
                    variant="top" 
                    src={product.image}  
                    style={{ width: '9rem', height: '12rem' }} 
                  />
                </center>

                <Card.Body>
                  <Card.Title>{product.title}</Card.Title>
                  <Card.Text>
                    ₹{product.price}
                  </Card.Text>
                </Card.Body>

                <Card.Footer style={{ display: "flex", justifyContent: "space-evenly", alignItems: "center" }}>
                  <Button variant='danger' onClick={() =>dispatch(removeItem(product.id)) }>
                    <MdOutlineShoppingCart/>
                  </Button>
                </Card.Footer>
              </Card>
            ))
          }
        </section>
      ) : (
        <h3 style={{ textAlign: "center", marginTop: "50px" }}>
          Wishlist is empty 😕
        </h3>
      )}
    </div>
  )
}

export default Wishlist