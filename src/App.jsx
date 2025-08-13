import './App.css'
import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import Layout from './Layout/Layout/Layout';
import Home from './Pages/Home/Home';
import Register from './Pages/Register/Register';
import { Toaster } from 'react-hot-toast';
import Login from './Pages/Login/Login';

function App() {
  var router = createBrowserRouter([
    {path: "", element: <Layout />, children: [
      {index: true, element: <Home />},
      {path: "Register", element: <Register />},
      {path: "Login", element: <Login />},
    ]}
  ]);

  return (
    <>
      <Toaster />
      <RouterProvider router={router} />
    </>
  )
}

export default App
