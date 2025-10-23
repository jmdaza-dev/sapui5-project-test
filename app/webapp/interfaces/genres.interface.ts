export interface GenresResponse {
  statusCode: number;
  data: Genre[];
}

export interface Genre {
  id: number;
  genre: string;
}

export interface CreateGenre {
  genre: string;
}
