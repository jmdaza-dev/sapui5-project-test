export class AuthorEntity {
  constructor(public id: number, public name: string, public surname: string) {}

  static fromObject(object: { [key: string]: any }): AuthorEntity {
    const { id, name, surname } = object;

    return new AuthorEntity(id, name, surname);
  }
}
