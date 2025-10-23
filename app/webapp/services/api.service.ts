interface ApiProvider {
  get<T>(id: number): Promise<T>;
  getAll<T>(): Promise<T>;
  post<T>(data: T): Promise<T>;
  delete(id: number): Promise<void>;
}

export default class ApiService implements ApiProvider {
  private baseUrl: string;

  constructor(public readonly endpoint: string) {
    this.baseUrl = `http://localhost:2904/api/v1/${endpoint}`;
  }

  async get<T>(id: number): Promise<T> {
    const response = await fetch(`this.baseUrl/${id}`);

    const result = (await response.json()) as T;

    return result;
  }

  async getAll<T>(): Promise<T> {
    const response = await fetch(this.baseUrl);

    const result = (await response.json()) as T;

    return result;
  }

  async post<T, R>(data: T): Promise<R> {
    const response = await fetch(this.baseUrl, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(data),
    });

    const result = (await response.json()) as R;

    return result;
  }

  async delete(id: number): Promise<void> {
    await fetch(`${this.baseUrl}/${id}`, {
      method: "DELETE",
    });
  }
}

export const bookApi = new ApiService("books");
export const authorApi = new ApiService("authors");
export const genreApi = new ApiService("genres");
export const publisherApi = new ApiService("publishers");
