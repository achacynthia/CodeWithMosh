import { useState } from "react";
import styles from "./ListGroup.module.css";
import style from 'styled-components';

const List = style.ul` // styled component
    list-style: none;
    padding: 0;
`;

interface ListItemProps {
    active: boolean;
}

const ListItem = style.li<ListItemProps>`
    padding: 5px;
    border: 1x solid #ccc;
    margin-bottom: 5px;
    cursor: pointer;
    background-color: ${(props) => (props.active ? "#007bff" : "white")};
    color: ${(props) => (props.active ? "white" : "black")};

    &:hover {
        background-color: #007bff;
        color: white;
    }

    
`;

interface Props {
    items: string[]; // array of items to display
    heading: string; // heading for the list

    onSelectItem: (item: string) => void;
}
// {items: []}
function ListGroup({ items, heading, onSelectItem}: Props) {

    
    // event handler

 // Hooks
          const [selectedItem, setSelectedItem] = useState(-1); // no item is selected initially
         

    return (
         <>
        <h1>{heading}</h1>
        {items.length === 0 && <p>No item found</p>}
        <List className="list-group">  // use class from CSS module combine the diferent styles using join, use array to combinemultiple classes
            {items.map((item, index) => (
                <ListItem 
                active={index === selectedItem}
                key={item} 
                onClick={ () => { setSelectedItem(index); onSelectItem(item); }}>
                    {item}

                </ListItem>))}
         </List>
  </>
    )

}
export default ListGroup;