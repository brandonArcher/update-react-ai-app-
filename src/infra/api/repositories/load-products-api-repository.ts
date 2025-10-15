import type { Product } from '@/domain/entities/product'
import type { LoadProductRepository } from '@/domain/repositories/load-products-repository'
import type { HttpClient } from '@/infra/api/clients/http-client'

export class LoadProductsApiRepository implements LoadProductRepository {
  constructor(
    private readonly client: HttpClient<Product[]>,
    private readonly url: string
  ) {}

  async loadProducts() {
    return this.client.request({
      url: `${this.url}/products/groups/123?id=456`,
      method: 'get'
    })
  }
}
