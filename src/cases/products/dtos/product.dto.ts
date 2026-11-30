import type { CategoryDTO } from '@/cases/categories/dtos/category.dto'

export interface ProductDTO {
  id: string
  name: string
  description: string | null
  price: number
  picture: string | null
  active: boolean
  isExtra: boolean
  category: CategoryDTO | null
  extras: ProductDTO[]
}
