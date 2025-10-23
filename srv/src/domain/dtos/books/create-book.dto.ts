export interface ICreateBookDto {
  title: string;
  rating: number;
  total_pages: number;
  author_id: number;
  genre_id: number;
  published_date: Date;
}
