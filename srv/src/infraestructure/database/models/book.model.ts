import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface BookAttributes {
  id: number;
  title: string;
  rating: number;
  total_pages: number;
  published_date: Date;
  author_id: number;
  genre_id: number;
}

type BookCreationAttributes = Partial<BookAttributes>;

class Book extends Model<BookAttributes, BookCreationAttributes> {
  declare id: number;
  declare name: string;

  static associate(models: { [key: string]: SequelizeModel }) {
    Book.hasMany(models.Publisher, { as: "publishers", foreignKey: "book_id" });

    Book.belongsTo(models.Author, { as: "author", foreignKey: "author_id" });

    Book.belongsTo(models.Genre, { as: "genre", foreignKey: "genre_id" });
  }

  static initModel(sequelize: Sequelize) {
    Book.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        title: {
          type: DataTypes.STRING(20),
          allowNull: false,
        },
        rating: {
          type: DataTypes.FLOAT,
          allowNull: false,
        },
        total_pages: {
          type: DataTypes.INTEGER,
          allowNull: false,
        },
        published_date: {
          type: DataTypes.DATEONLY,
          allowNull: false,
        },
        author_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "authors",
            key: "id",
          },
          onDelete: "CASCADE",
        },
        genre_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "genres",
            key: "id",
          },
          onDelete: "CASCADE",
        },
      },
      { modelName: "Book", paranoid: false, sequelize }
    );
  }
}

export default Book;
