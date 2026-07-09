export interface HttpClientRequestConfig extends RequestInit {
  params?: Record<string, string>;
}

export interface IHttpClient {
  get<T>(url: string, config?: HttpClientRequestConfig): Promise<T>;
  post<T>(url: string, data?: any, config?: HttpClientRequestConfig): Promise<T>;
  put<T>(url: string, data?: any, config?: HttpClientRequestConfig): Promise<T>;
  delete<T>(url: string, config?: HttpClientRequestConfig): Promise<T>;
}

export class FetchHttpClient implements IHttpClient {
  private baseUrl: string;
  private customFetch?: typeof fetch;

  constructor(baseUrl: string = "", customFetch?: typeof fetch) {
    this.baseUrl = baseUrl;
    this.customFetch = customFetch;
  }

  private get fetchFn() {
    return this.customFetch || fetch;
  }

  private async request<T>(url: string, config: HttpClientRequestConfig = {}): Promise<T> {
    let fullUrl = `${this.baseUrl}${url}`;

    if (config.params) {
      const searchParams = new URLSearchParams(config.params);
      fullUrl += `?${searchParams.toString()}`;
    }

    const response = await this.fetchFn(fullUrl, {
      ...config,
      headers: {
        "Content-Type": "application/json",
        ...config.headers,
      },
    });

    if (!response.ok) {
      const errorBody = await response.json().catch(() => null);
      throw new Error(errorBody?.message || `HTTP error! status: ${response.status}`);
    }

    // Handle empty responses
    if (response.status === 204) {
      return {} as T;
    }

    return response.json() as Promise<T>;
  }

  public async get<T>(url: string, config?: HttpClientRequestConfig): Promise<T> {
    return this.request<T>(url, { ...config, method: "GET" });
  }

  public async post<T>(url: string, data?: any, config?: HttpClientRequestConfig): Promise<T> {
    return this.request<T>(url, {
      ...config,
      method: "POST",
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  public async put<T>(url: string, data?: any, config?: HttpClientRequestConfig): Promise<T> {
    return this.request<T>(url, {
      ...config,
      method: "PUT",
      body: data ? JSON.stringify(data) : undefined,
    });
  }

  public async delete<T>(url: string, config?: HttpClientRequestConfig): Promise<T> {
    return this.request<T>(url, { ...config, method: "DELETE" });
  }
}
