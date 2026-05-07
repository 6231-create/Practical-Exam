import React,{ useEffect, useState } from 'react' 
import User from "./components/Users";
import LikeButton from "./components/LikeButton"
import Users from './components/Users';

const App = () => {
  return (
    <div>
      <Users />
      <LikeButton />
    </div>
  )
}

export default App