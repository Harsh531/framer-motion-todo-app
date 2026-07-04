import Header from './Header'
import { Outlet } from 'react-router-dom'

export default function Layout() {
  return (
    <div className="flex flex-col w-full min-h-screen bg-background text-foreground transition-colors overflow-hidden">
      <Header />

      <main className="flex flex-col items-center gap-2 ">
        <div className="mx-auto w-[70%]  px-0 py-8 flex flex-col items-center justify-center overflow-y-auto ">
          <Outlet />
        </div>
      </main>
    </div>
  )
}