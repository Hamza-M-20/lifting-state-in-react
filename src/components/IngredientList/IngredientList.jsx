// src/components/IngredientList/IngredientList.jsx

import Button from "../Button/Button";

const IngredientList = (props) => {
  return (
  <ul>
    {props.ingredients.map((ingredients, index) => 
  <li key={index}>{ingredients.name} {""}
   <button onClick={() => props.onAdd(ingredients)}>Add</button>
  </li>
)}
</ul>
  )
};

export default IngredientList;
