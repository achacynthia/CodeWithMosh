import React from 'react'

 interface Props {
        productCount: number;
    } 
const Navbar = ({productCount}: Props) => {
   
  return (
    <div>Navbar: {productCount}</div>
  )
}

export default Navbar