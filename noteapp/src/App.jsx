import { createBrowserRouter, RouterProvider } from 'react-router-dom'
import NotesHub from './components/NotesHub'
import './App.css'

const router = createBrowserRouter([
  {
    path: '/',
    element: <NotesHub />
  }
])

function App() {

  return (
    <>
      <RouterProvider router={router} />
    </>
  )
}

export default App
