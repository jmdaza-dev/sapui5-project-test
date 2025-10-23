export interface AuthorsResponse {
  statusCode: number;
  data: Author[];
}

export interface Author {
  id: number;
  name: string;
  surname: string;
}

export interface CreateAuthor {
  name: string;
  surname: string;
}
