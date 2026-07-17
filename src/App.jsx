import React,
 { useState, useEffect } from 'react';
 import ToDoApp from './ToDoApp.jsx';
 import logo from "./assets/logo.svg"
import './App.css'
function App() {
  return (
    <div className="flex justify-center items-center  w-screen h-screen ">
      <div className="h-3/4  w-3/6 flex-col justify-center-safe items-center ">
        <div className='flex justify-center'><img src={logo}alt="" className=' w-7/10 '/></div>
        <div>
          <ToDoApp />
          
          
        </div>
      </div>
    </div>
  );
}
export default App