import type { Product } from '@/domain/entities/product'

export interface LoadProductRepository {
  loadProducts(): Promise<Product[]>
}
