import { useState } from 'react'
import Dashboard from './web/admin/Dashboard'
import { Route, Routes } from 'react-router-dom';

/** Web **/
import Web from './web/Web';

/** Mobile **/
//import Mob from './mob/Mob'; <Route path="/mob/*" element={<Mob />}></Route>

 

function App() {
 
  return (
    <>
       

      <Routes>
          <Route path="*" element={<Web />}></Route>
          <Route path="/web/*" element={<Web />}></Route>
       </Routes>
      
    </>
  )
}

export default App
