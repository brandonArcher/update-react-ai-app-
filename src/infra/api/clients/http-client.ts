export type HttpRequest = {
  url: string
  method: HttpMethod
  body?: Record<string, unknown>
  headers?: Record<string, unknown>
  params?: Record<string, string>
  queryString?: Record<string, string>
}

export type HttpMethod = 'post' | 'get' | 'put' | 'delete'

export interface HttpClient<T = unknown> {
  request (input: HttpRequest): Promise<T>
}
