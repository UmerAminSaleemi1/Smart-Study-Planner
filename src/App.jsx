
import { BrowserRouter, Route, Routes, Navigate } from 'react-router-dom'
import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import heroImg from './assets/hero.png'
import './App.css'
import LoginPage from './pages/Login/loginPage'
import RegisterPage from './pages/SignUp/register'


function App() {

  return <RegisterPage/>

}

export default App;