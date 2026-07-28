import { createBrowserRouter } from 'react-router-dom'

import Layout from '../components/layout/Layout'
import Home from '../pages/Home'
import About from '../pages/About'
import Faculty from '../pages/Faculty'
import Academic from '../pages/Academic'
import Research from '../pages/Research'
import Laboratory from '../pages/Laboratory'
import Gallery from '../pages/Gallery'
import Notice from '../pages/Notice'
import Contact from '../pages/Contact'
import NotFound from '../pages/NotFound'

/**
 * Central route table.
 *
 * Every public page is nested under the shared `Layout` (Navbar + Footer)
 * as a single parent route, so adding a new public page only ever means
 * adding one more entry to `children` below.
 *
 * Future admin routes must NOT be added under this `Layout` parent — give
 * them their own top-level sibling entry (with their own layout, or none),
 * e.g.:
 *   { path: '/admin', element: <AdminLayout />, children: [...] }
 */
const router = createBrowserRouter([
  {
    element: <Layout />,
    children: [
      { path: '/', element: <Home /> },
      { path: '/about', element: <About /> },
      { path: '/faculty', element: <Faculty /> },
      { path: '/academic', element: <Academic /> },
      { path: '/research', element: <Research /> },
      { path: '/laboratories', element: <Laboratory /> },
      { path: '/gallery', element: <Gallery /> },
      { path: '/notice', element: <Notice /> },
      { path: '/contact', element: <Contact /> },
      { path: '*', element: <NotFound /> },
    ],
  },
])

export default router
