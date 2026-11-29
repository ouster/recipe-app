'use client'

import { useState } from 'react'
import { useParams } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import Link from 'next/link'
import { mockRecipes } from '@/data/mock-recipes'
import type { MockRecipe } from '@/data/mock-recipes'

export default function RecipePage() {
  const params = useParams<{ id: string }>()
  const recipe = mockRecipes.find(r => r.id === params.id)
  const [isFavorite, setIsFavorite] = useState(false)

  if (!recipe) return <div className="container mx-auto px-4 py-16 text-center">Recipe not found.</div>

  return (
    <div className="container mx-auto px-4 py-8 max-w-4xl">
      <Link href="/" className="text-sm text-muted-foreground hover:text-foreground mb-6 inline-block">&larr; Back to browse</Link>

      <img src={recipe.image_url} alt={recipe.title} className="w-full h-64 object-cover rounded-xl mb-6" />

      <div className="flex items-start justify-between mb-4">
        <div>
          <h1 className="text-4xl font-bold mb-2">{recipe.title}</h1>
          <div className="flex items-center gap-2">
            <Avatar className="h-8 w-8">
              <AvatarFallback>{recipe.author[0].toUpperCase()}</AvatarFallback>
            </Avatar>
            <span className="text-muted-foreground">{recipe.author}</span>
          </div>
        </div>
        <Button variant="outline" size="sm" onClick={() => setIsFavorite(!isFavorite)}>
          {isFavorite ? '&#9829; Saved' : '&#9825; Save'}
        </Button>
      </div>

      <div className="flex gap-2 flex-wrap mb-6">
        <Badge variant="secondary">{recipe.cuisine}</Badge>
        {recipe.dietary_tags.map(tag => <Badge key={tag}>{tag}</Badge>)}
        <Badge>{recipe.prep_time + recipe.cook_time} min total</Badge>
        <Badge>Prep: {recipe.prep_time} min</Badge>
        <Badge>Cook: {recipe.cook_time} min</Badge>
        <Badge>{recipe.servings} servings</Badge>
      </div>

      <p className="text-lg text-muted-foreground mb-8">{recipe.description}</p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <Card>
          <CardHeader><CardTitle>Ingredients</CardTitle></CardHeader>
          <CardContent>
            <ul className="space-y-2">
              {recipe.ingredients.map((ing, idx) => (
                <li key={idx} className="flex justify-between border-b pb-1">
                  <span>{ing.name}</span>
                  <span className="text-muted-foreground whitespace-nowrap ml-4">
                    {ing.quantity} {ing.unit}
                  </span>
                </li>
              ))}
            </ul>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Instructions</CardTitle></CardHeader>
          <CardContent>
            <ol className="space-y-4">
              {recipe.instructions.map((step, idx) => (
                <li key={idx} className="flex gap-3">
                  <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold">
                    {idx + 1}
                  </span>
                  <p>{step}</p>
                </li>
              ))}
            </ol>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
