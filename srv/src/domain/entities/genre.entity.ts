export class GenreEntity {
  constructor(public id: number, public genre: string) {}

  static fromObject(object: { [key: string]: any }): GenreEntity {
    const { id, genre } = object;

    return new GenreEntity(id, genre);
  }
}
