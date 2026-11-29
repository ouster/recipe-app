'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Button } from '@/components/ui/button'

export function Navbar() {
  const pathname = usePathname()

  const isActive = (path: string) => pathname === path ? 'text-primary font-semibold' : 'text-muted-foreground hover:text-foreground'

  return (
    <header className="border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container mx-auto flex h-16 items-center justify-between px-4">
        <Link href="/" className="flex items-center gap-2 text-xl font-bold">
          <span className="text-2xl">&#127859;</span>
          <span>RecipeBox</span>
        </Link>

        <nav className="flex items-center gap-6">
          <Link href="/" className={isActive('/')}>Browse</Link>
          <Link href="/favorites" className={isActive('/favorites')}>Favorites</Link>
          <Link href="/recipes/new">
            <Button size="sm">+ Add Recipe</Button>
          </Link>
        </nav>
      </div>
    </header>
  )
}
