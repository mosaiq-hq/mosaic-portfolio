import { createRootRoute, Outlet, useLocation } from '@tanstack/react-router'
import { useState } from 'react'
import { PortfolioIntro } from '../components/intro/PortfolioIntro'
import { Footer } from '../components/layout/Footer'
import { Header } from '../components/layout/Header'
import { NotFoundPage } from '../components/layout/NotFoundPage'

export const Route = createRootRoute({
  component: RootLayout,
  notFoundComponent: NotFoundPage,
})

function RootLayout() {
  const pathname = useLocation({ select: (location) => location.pathname })
  // Only the route on the initial document load can start the intro.
  const [playIntro] = useState(() => pathname === '/')

  return (
    <>
      <Header />
      <main>
        <Outlet />
      </main>
      <Footer showWave={pathname === '/'} />
      {playIntro && <PortfolioIntro />}
    </>
  )
}
