export interface PublishersResponse {
  statusCode: number;
  data: Publisher[];
}

export interface Publisher {
  id: number;
  name: string;
}

export interface CreatePublisher {
  name: string;
  book_id: number;
}
