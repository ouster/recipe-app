'use client'

import { useState, useMemo } from 'react'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import Link from 'next/link'
import { mockRecipes } from '@/data/mock-recipes'

export default function FavoritesPage() {
  const [favIds, setFavIds] = useState(new Set(['1', '3', '5']))

  const favorites = useMemo(
    () => mockRecipes.filter(r => favIds.has(r.id)),
    [favIds]
  )

  const toggleFav = (id: string) => {
    setFavIds(prev => {
      const next = new Set(prev)
      if (next.has(id)) next.delete(id)
      else next.add(id)
      return next
    })
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      <h1 className="text-3xl font-bold mb-8">&#9829; Your Favorites</h1>

      {favorites.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground mb-4">No favorites yet.</p>
          <Link href="/" className="text-primary underline">Browse recipes</Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {favorites.map(recipe => (
            <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
              <Card className="group hover:shadow-lg transition-shadow h-full">
                {recipe.image_url && (
                  <img src={recipe.image_url} alt={recipe.title} className="w-full h-48 object-cover rounded-t-lg" />
                )}
                <CardHeader>
                  <CardTitle className="group-hover:text-primary transition-colors line-clamp-2">
                    {recipe.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recipe.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">{recipe.description}</p>
                  )}
                  <div className="flex gap-2 flex-wrap">
                    {recipe.cuisine && <Badge variant="secondary">{recipe.cuisine}</Badge>}
                    <Badge>{recipe.prep_time + recipe.cook_time} min</Badge>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      )}
    </div>
  )
}
