'use client'

import { useState } from 'react'
import { useRouter } from 'next/navigation'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

const CUISINES = ['American', 'Italian', 'Mexican', 'Chinese', 'Japanese', 'Indian', 'French', 'Thai', 'Mediterranean', 'Korean']
const TAGS = ['Vegetarian', 'Vegan', 'Gluten-Free', 'Dairy-Free', 'Keto', 'Paleo', 'Nut-Free']
const UNITS = ['g', 'kg', 'ml', 'l', 'cup', 'tbsp', 'tsp', 'oz', 'lb', 'piece', 'slice', 'clove', 'pinch', '']

export default function NewRecipePage() {
  const router = useRouter()
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [image_url, setImage_url] = useState('')
  const [prep_time, setPrep_time] = useState<number | ''>('')
  const [cook_time, setCook_time] = useState<number | ''>('')
  const [servings, setServings] = useState<number | ''>('')
  const [cuisine, setCuisine] = useState('')
  const [selectedTags, setSelectedTags] = useState<string[]>([])
  const [ingredients, setIngredients] = useState([{ name: '', quantity: '', unit: '' }])
  const [instructions, setInstructions] = useState([''])
  const [submitting, setSubmitting] = useState(false)

  const addIngredient = () => setIngredients([...ingredients, { name: '', quantity: '', unit: '' }])
  const removeIngredient = (idx: number) => setIngredients(ingredients.filter((_, i) => i !== idx))
  const updateIngredient = (idx: number, field: string, value: string) => {
    const u = [...ingredients]; u[idx] = { ...u[idx], [field]: value }; setIngredients(u)
  }
  const addInstruction = () => setInstructions([...instructions, ''])
  const removeInstruction = (idx: number) => setInstructions(instructions.filter((_, i) => i !== idx))
  const updateInstruction = (idx: number, value: string) => {
    const u = [...instructions]; u[idx] = value; setInstructions(u)
  }
  const toggleTag = (tag: string) => {
    setSelectedTags(p => p.includes(tag) ? p.filter(t => t !== tag) : [...p, tag])
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitting(true)
    const recipe = {
      id: Date.now().toString(), title, description,
      image_url: image_url || null,
      prep_time: prep_time || null, cook_time: cook_time || null,
      servings: servings || null, cuisine: cuisine || null,
      dietary_tags: selectedTags,
      ingredients: ingredients.filter(i => i.name.trim()),
      instructions: instructions.filter(i => i.trim()),
    }
    const saved = JSON.parse(localStorage.getItem('recipes') || '[]')
    saved.unshift(recipe)
    localStorage.setItem('recipes', JSON.stringify(saved))
    alert('Recipe saved! (saved to localStorage in demo mode)')
    setSubmitting(false)
    router.push('/')
  }

  return (
    <div className="container mx-auto px-4 py-8 max-w-3xl">
      <h1 className="text-3xl font-bold mb-8">Add a Recipe</h1>
      <form onSubmit={handleSubmit} className="space-y-6">

        <Card>
          <CardHeader><CardTitle>Basic Info</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Title</Label>
              <Input value={title} onChange={e => setTitle(e.target.value)} placeholder="e.g., Grandma's Chocolate Cake" required />
            </div>
            <div className="space-y-2">
              <Label>Description</Label>
              <Textarea value={description} onChange={e => setDescription(e.target.value)} placeholder="A brief description..." rows={2} />
            </div>
            <div className="space-y-2">
              <Label>Image URL</Label>
              <Input value={image_url} onChange={e => setImage_url(e.target.value)} placeholder="https://..." />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Time & Servings</CardTitle></CardHeader>
          <CardContent className="grid grid-cols-3 gap-4">
            <div className="space-y-2">
              <Label>Prep Time (min)</Label>
              <Input type="number" min="0" value={prep_time} onChange={e => setPrep_time(Number(e.target.value) || '')} />
            </div>
            <div className="space-y-2">
              <Label>Cook Time (min)</Label>
              <Input type="number" min="0" value={cook_time} onChange={e => setCook_time(Number(e.target.value) || '')} />
            </div>
            <div className="space-y-2">
              <Label>Servings</Label>
              <Input type="number" min="1" value={servings} onChange={e => setServings(Number(e.target.value) || '')} />
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader><CardTitle>Cuisine & Tags</CardTitle></CardHeader>
          <CardContent className="space-y-4">
            <div className="space-y-2">
              <Label>Cuisine</Label>
              <select value={cuisine} onChange={e => setCuisine(e.target.value)} className="w-full rounded-md border bg-background px-3 py-2">
                <option value="">Select...</option>
                {CUISINES.map(c => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div className="space-y-2">
              <Label>Dietary Tags</Label>
              <div className="flex flex-wrap gap-2">
                {TAGS.map(tag => (
                  <button key={tag} type="button" onClick={() => toggleTag(tag)}
                    className={`px-3 py-1 rounded-full text-sm border ${selectedTags.includes(tag) ? 'bg-primary text-primary-foreground border-primary' : 'bg-background hover:bg-muted'}`}>
                    {tag}
                  </button>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Ingredients</CardTitle>
            <Button type="button" size="sm" onClick={addIngredient}>+ Add</Button>
          </CardHeader>
          <CardContent className="space-y-3">
            {ingredients.map((ing, idx) => (
              <div key={idx} className="flex gap-2">
                <Input placeholder="Name" value={ing.name} onChange={e => updateIngredient(idx, 'name', e.target.value)} className="flex-1" />
                <Input placeholder="Qty" value={ing.quantity} onChange={e => updateIngredient(idx, 'quantity', e.target.value)} className="w-24" />
                <select value={ing.unit} onChange={e => updateIngredient(idx, 'unit', e.target.value)} className="w-20 rounded-md border bg-background px-2 py-2">
                  {UNITS.map(u => <option key={u} value={u}>{u || '—'}</option>)}
                </select>
                <Button type="button" variant="ghost" size="sm" onClick={() => removeIngredient(idx)} disabled={ingredients.length === 1}>&#x2715;</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="flex flex-row items-center justify-between">
            <CardTitle>Instructions</CardTitle>
            <Button type="button" size="sm" onClick={addInstruction}>+ Step</Button>
          </CardHeader>
          <CardContent className="space-y-4">
            {instructions.map((step, idx) => (
              <div key={idx} className="flex gap-3">
                <span className="flex-shrink-0 w-7 h-7 rounded-full bg-primary text-primary-foreground flex items-center justify-center text-sm font-semibold mt-2">{idx + 1}</span>
                <Textarea placeholder={`Step ${idx + 1}...`} value={step} onChange={e => updateInstruction(idx, e.target.value)} className="flex-1" rows={2} />
                <Button type="button" variant="ghost" size="sm" onClick={() => removeInstruction(idx)} disabled={instructions.length === 1} className="mt-2">&#x2715;</Button>
              </div>
            ))}
          </CardContent>
        </Card>

        <Button type="submit" className="w-full text-lg" disabled={submitting || !title.trim()}>
          {submitting ? 'Saving...' : 'Save Recipe (Demo)'}
        </Button>
      </form>
    </div>
  )
}
