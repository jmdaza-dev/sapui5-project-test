import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface AuthorAttributes {
  id: number;
  name: string;
  surname: string;
}

type AuthorCreationAttributes = Partial<AuthorAttributes>;

class Author extends Model<AuthorAttributes, AuthorCreationAttributes> {
  declare id: number;
  declare name: string;

  static associate(models: { [key: string]: SequelizeModel }) {
    Author.hasOne(models.Book, { as: "book", foreignKey: "author_id" });
  }

  static initModel(sequelize: Sequelize) {
    Author.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        name: {
          type: DataTypes.STRING(50),
          allowNull: false,
        },
        surname: {
          type: DataTypes.STRING(50),
          allowNull: false,
        },
      },
      { modelName: "Author", paranoid: false, sequelize }
    );
  }
}

export default Author;
