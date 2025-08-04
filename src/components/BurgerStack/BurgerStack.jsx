// src/components/BurgerStack/BurgerStack.jsx

import Button from "../Button/Button";

const BurgerStack = (props) => {
     //console.log('Stack contents:', props.stack);
    return (
     props.stack.length > 0 ? (
     <ul>
    {props.stack.map((stack, index) => {
    return <li key={index} style={{ background: stack.color }}>
        {stack.name} 
     <button onClick={() => props.onRemove(index)}>X</button>
    
     </li>
    })}
    </ul>
) : (
    <p>No Ingredients</p>
)
    );
};
export default BurgerStack;
    




