import { createContext, useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'

import ChildA from "./ChildA"; 
const data = createContext();
const data2 = createContext();

function App() {
  const name = "ITVEDANT";
  const address = "Thane";
/*hello*/
  return (
    <div>
      <h2>useContext Hook....</h2>
      <data.Provider value={name}> 
        <data2.Provider value={address}>
          <ChildA/>
        </data2.Provider>
      </data.Provider>
    </div>
  )

}

export default App;
export {data, data2};