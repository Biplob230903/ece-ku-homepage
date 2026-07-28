import { RouterProvider } from 'react-router-dom'
import router from './routes'

/**
 * Route composition root. Actual route-to-page mapping — including the
 * shared Layout (Navbar + Footer) wrapping every public page — lives in
 * `src/routes/index.jsx`; App.jsx just provides the router.
 */
function App() {
  return <RouterProvider router={router} />
}

export default App
