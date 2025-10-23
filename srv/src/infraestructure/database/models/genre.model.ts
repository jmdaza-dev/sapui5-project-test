import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface GenreAttributes {
  id: number;
  genre: string;
}

type GenreCreationAttributes = Partial<GenreAttributes>;

class Genre extends Model<GenreAttributes, GenreCreationAttributes> {
  declare id: number;
  declare genre: string;

  static associate(models: { [key: string]: SequelizeModel }) {
    Genre.hasOne(models.Book, { as: "book", foreignKey: "genre_id" });
  }

  static initModel(sequelize: Sequelize) {
    Genre.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        genre: {
          type: DataTypes.STRING(20),
          allowNull: false,
        },
      },
      { modelName: "Genre", paranoid: false, sequelize }
    );
  }
}

export default Genre;
