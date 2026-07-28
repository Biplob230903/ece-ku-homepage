import { Outlet } from 'react-router-dom'
import Navbar from './Navbar'
import Footer from './Footer'

/**
 * Shared public-site layout: Navbar + routed page content + Footer.
 *
 * Wired up as the parent element for every public route in
 * `src/routes/index.jsx`. Future admin routes should NOT use this layout —
 * add them as sibling top-level entries in the router with their own
 * (or no) layout, so the public Navbar/Footer never leak into admin UI.
 */
export default function Layout() {
  return (
    <div className="flex min-h-screen flex-col bg-white dark:bg-primary-950">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  )
}
