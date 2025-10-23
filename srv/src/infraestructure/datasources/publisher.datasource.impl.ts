import {
  ICreatePublisherDto,
  PublisherDatasource,
  PublisherEntity,
} from "../../domain";

import Author from "../database/models/author.model";
import Book from "../database/models/book.model";
import Genre from "../database/models/genre.model";
import Publisher from "../database/models/publisher.model";

export class PublisherDatasourceImpl implements PublisherDatasource {
  async create(data: ICreatePublisherDto): Promise<PublisherEntity> {
    const publisher = await Publisher.create(data);

    return PublisherEntity.fromObject(publisher);
  }

  async delete(id: number): Promise<void> {
    await Publisher.destroy({ where: { id } });
  }

  async findAll(): Promise<PublisherEntity[]> {
    const publishers = await Publisher.findAll({
      attributes: ["id", "name"],
      include: [
        {
          as: "book",
          attributes: [
            "id",
            "title",
            "rating",
            "total_pages",
            "published_date",
          ],
          include: [
            {
              association: "author",
              attributes: ["id", "name", "surname"],
              model: Author,
            },
            {
              association: "genre",
              attributes: ["id", "genre"],
              model: Genre,
            },
          ],
          model: Book,
        },
      ],
    });

    return publishers.map(PublisherEntity.fromObject);
  }

  async findOne(id: number): Promise<PublisherEntity | null> {
    const publisher = await Publisher.findOne({
      attributes: ["id", "name"],
      include: [
        {
          as: "book",
          attributes: [
            "id",
            "title",
            "rating",
            "total_pages",
            "published_date",
          ],
          include: [
            {
              association: "author",
              attributes: ["id", "name", "surname"],
              model: Author,
            },
            {
              association: "genre",
              attributes: ["id", "genre"],
              model: Genre,
            },
          ],
          model: Book,
        },
      ],
      where: { id },
    });

    return publisher ? PublisherEntity.fromObject(publisher) : null;
  }
}
