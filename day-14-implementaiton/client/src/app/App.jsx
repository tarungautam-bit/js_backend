import { useState } from 'react'

import './App.css'
import router from './app.routes'
import { RouterProvider } from 'react-router'
import { AuthProvider } from '../features/context/AuthContext'

function App() {
  const [count, setCount] = useState(0)

  return (
    <AuthProvider>
      <RouterProvider router = {router}/>
    </AuthProvider>
  )
}

export default App
