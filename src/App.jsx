import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import IngredientList from './components/IngredientList/IngredientList'
import BurgerStack from './components/BurgerStack/BurgerStack'
import ingredient from './components/Ingredient/Ingredient'


// src/App.jsx

import './App.css';

const App = () => {
  const [stack, setStack] = useState([]);
  const addToBurger = (ingredients) => {
    setStack((prevStack) => [...prevStack, ingredients]);
  }
  const removeFromBurger = (indexToRemove) => {
    const newStack = stack.filter((item, index) => {
    return index !== indexToRemove;
    })
    setStack(newStack);
  }
  const availableIngredients = [
    { name: 'Kaiser Bun', color: 'saddlebrown' },
    { name: 'Sesame Bun', color: 'sandybrown' },
    { name: 'Gluten Free Bun', color: 'peru' },
    { name: 'Lettuce Wrap', color: 'olivedrab' },
    { name: 'Beef Patty', color: '#3F250B' },
    { name: 'Soy Patty', color: '#3F250B' },
    { name: 'Black Bean Patty', color: '#3F250B' },
    { name: 'Chicken Patty', color: 'burlywood' },
    { name: 'Lettuce', color: 'lawngreen' },
    { name: 'Tomato', color: 'tomato' },
    { name: 'Bacon', color: 'maroon' },
    { name: 'Onion', color: 'lightyellow' },
    { name: 'Cheddar Cheese', color: '#FDE18B' },
    { name: 'Swiss Cheese', color: '#F1E1A8' },
  ];

  return (
    <main>
      <h1>Burger Stacker</h1>
      <section className='container'>
        <div className='ingredient-list'>
      <IngredientList 
      ingredients={availableIngredients} 
      onAdd={addToBurger} 
      />
      </div>
      <div className='burger-stack'>
      <BurgerStack 
      stack ={stack} 
      onRemove={removeFromBurger}
       />
      </div>
    

      </section>
    </main>
  );
};

export default App;

