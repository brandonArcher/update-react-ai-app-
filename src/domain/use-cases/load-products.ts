import type { Product } from '@/domain/entities/product'
import type { LoadProductRepository } from '@/domain/repositories/load-products-repository'

export class LoadProducts {
  constructor(private readonly repo: LoadProductRepository) { }

  async execute(): Promise<Product[]> {
    return this.repo.loadProducts()
  }
}
