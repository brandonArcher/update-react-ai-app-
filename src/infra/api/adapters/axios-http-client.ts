import axios from 'axios'

import type { HttpClient, HttpRequest } from '@/infra/api/clients/http-client'

export class AxiosHttpClient<T> implements HttpClient<T> {
  async request(input: HttpRequest): Promise<T> {
    const url = this.buildFinalUrl(input.url, input.params, input.queryString)
    const response = await axios.request({
      url,
      method: input.method,
      data: input.body
    })
    return response.data
  }

  private buildFinalUrl(url: string, params?: Record<string, string>, queryString?: Record<string, string>): string {
    let finalUrl = this.replaceParams(url, params)
    finalUrl = this.removeTrailingSlash(finalUrl)
    finalUrl = this.appendQueryString(finalUrl, queryString)
    return finalUrl
  }

  private replaceParams(url: string, params?: Record<string, string>): string {
    if (!params || Object.keys(params).length === 0) return url
    let processedUrl = url
    for (const [key, value] of Object.entries(params)) {
      processedUrl = processedUrl.replace(`:${key}`, value ?? '')
    }
    return processedUrl
  }

  private removeTrailingSlash(url: string): string {
    return url.replace(/\/+$/, '')
  }

  private appendQueryString(url: string, queryString?: Record<string, string>): string {
    if (!queryString || Object.keys(queryString).length === 0) return url
    const queryParams = Object.entries(queryString)
      .map(([key, value]) => `${encodeURIComponent(key)}=${encodeURIComponent(value)}`)
      .join('&')
    return `${url}?${queryParams}`
  }
}
