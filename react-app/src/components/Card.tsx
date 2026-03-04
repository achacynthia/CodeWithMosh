import React from 'react'

interface Props {
    cardItems: string[];
    onClear: () => void;
}


const Card = ({cardItems, onClear}: Props) => {
  return (
    <>
    <div>Card</div>
    <ul>
        {cardItems.map((item, index) => (
            <li key={index}>{item}</li>
        ))}
    </ul>
    <button onClick={onClear}>Clear</button>
    </>
  )
}

export default Card