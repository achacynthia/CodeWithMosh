import React, { useState } from 'react'

interface Props {
    children: string;
    maxChars?: number;
}

const ExpandText = ({ children , maxChars = 100 }: Props ) => {

    const [isExpand, setExpand] = useState(false);

    if (children.length <= maxChars) return <p>{children}</p>;
    
    const text = isExpand ? children : children.substring(0, maxChars);

    return <p>{text}...<button onClick={() => setExpand(!isExpand)}>{isExpand ? "Read Less" : "Read More"}</button></p>
    
  return (
    <div>
       {children}
    </div>
  )
}

export default ExpandText