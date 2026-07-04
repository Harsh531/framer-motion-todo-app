import React from 'react'
import ThemeToggle from './ThemeToggle'
import { Button } from '../ui/button'
import { useNavigate } from 'react-router-dom'

export default function Header() {
  const navigate = useNavigate()
  return (
    <header className="border-b flex justify-center">
      <div className="mx-auto w-[70%] flex h-16 max-w-6xl items-center justify-between px-6">
        <Button variant={"destructive"} onClick={() => navigate("/")}>Motion Todos</Button>

        <div>
          <ThemeToggle />
        </div>
      </div>
    </header>
  )
}
