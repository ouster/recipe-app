'use client'

import { useState, useMemo } from 'react'
import { Input } from '@/components/ui/input'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Avatar, AvatarFallback } from '@/components/ui/avatar'
import Link from 'next/link'
import { mockRecipes } from '@/data/mock-recipes'
import type { MockRecipe } from '@/data/mock-recipes'

const DIETARY_TAGS = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo', 'Nut-Free']

export default function Home() {
  const [search, setSearch] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])

  const filtered = useMemo(() => {
    return mockRecipes.filter(recipe => {
      if (search && !recipe.title.toLowerCase().includes(search.toLowerCase())) return false
      if (selectedTags.length > 0 && !selectedTags.some(t => recipe.dietary_tags.includes(t))) return false
      return true
    })
  }, [search, selectedTags])

  const toggleTag = (tag: string) => {
    setSelectedTags(prev =>
      prev.includes(tag) ? prev.filter(t => t !== tag) : [...prev, tag]
    )
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-6xl">
      {/* Hero / Search */}
      <section className="mb-10 text-center">
        <h1 className="text-4xl font-bold mb-3">Discover Delicious Recipes</h1>
        <p className="text-muted-foreground mb-6">
          Browse our collection of curated recipes from around the world.
        </p>

        <div className="max-w-xl mx-auto flex gap-2">
          <Input
            placeholder="Search recipes..."
            value={search}
            onChange={e => setSearch(e.target.value)}
            className="text-lg"
          />
        </div>

        {/* Tag filters */}
        <div className="flex flex-wrap justify-center gap-2 mt-4">
          {DIETARY_TAGS.map(tag => (
            <button
              key={tag}
              onClick={() => toggleTag(tag)}
              className={`px-3 py-1 rounded-full text-sm border transition-colors ${
                selectedTags.includes(tag)
                  ? 'bg-primary text-primary-foreground border-primary'
                  : 'bg-background hover:bg-muted'
              }`}
            >
              {tag}
            </button>
          ))}
        </div>
      </section>

      {/* Recipe Grid */}
      {filtered.length === 0 ? (
        <div className="text-center py-20">
          <p className="text-xl text-muted-foreground mb-4">No recipes match your filters.</p>
          <button
            onClick={() => { setSearch(''); setSelectedTags([]) }}
            className="text-primary underline"
          >
            Clear filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filtered.map(recipe => (
            <Link key={recipe.id} href={`/recipes/${recipe.id}`}>
              <Card className="group hover:shadow-lg transition-shadow h-full">
                {recipe.image_url && (
                  <img
                    src={recipe.image_url}
                    alt={recipe.title}
                    className="w-full h-48 object-cover rounded-t-lg"
                  />
                )}
                <CardHeader>
                  <CardTitle className="group-hover:text-primary transition-colors line-clamp-2">
                    {recipe.title}
                  </CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  {recipe.description && (
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {recipe.description}
                    </p>
                  )}
                  <div className="flex items-center gap-2">
                    <Avatar className="h-6 w-6">
                      <AvatarFallback>
                        {(recipe.author ?? 'U')[0].toUpperCase()}
                      </AvatarFallback>
                    </Avatar>
                    <span className="text-sm text-muted-foreground">
                      {recipe.author}
                    </span>
                  </div>
                  <div className="flex gap-2 flex-wrap">
                    {recipe.cuisine && <Badge variant="secondary">{recipe.cuisine}</Badge>}
                    {(recipe.prep_time || recipe.cook_time) && (
                      <Badge>
                        {recipe.prep_time + recipe.cook_time} min
                      </Badge>
                    )}
                    {recipe.servings && <Badge>{recipe.servings} servings</Badge>}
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

