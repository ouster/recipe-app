export interface Recipe {
  id: string
  user_id: string
  title: string
  description: string | null
  image_url: string | null
  prep_time: number | null
  cook_time: number | null
  servings: number | null
  cuisine: string | null
  dietary_tags: string[] | null
  status: 'draft' | 'published'
  created_at: string
  updated_at: string
}

export interface RecipeIngredient {
  id: string
  recipe_id: string
  ingredient_name: string
  quantity: string
  unit: string | null
}

export interface RecipeInstruction {
  id: string
  recipe_id: string
  step_number: number
  instruction_text: string
}

export interface User {
  id: string
  email: string
  name: string | null
  avatar_url: string | null
  created_at: string
}
