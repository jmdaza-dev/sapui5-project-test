import { DataTypes, Model, Sequelize } from "sequelize";

import { SequelizeModel } from "../sequelize";

interface PublisherAttributes {
  id: number;
  name: string;
  book_id: number;
}

type PublisherCreationAttributes = Partial<PublisherAttributes>;

class Publisher extends Model<
  PublisherAttributes,
  PublisherCreationAttributes
> {
  declare id: number;
  declare name: string;

  static associate(models: { [key: string]: SequelizeModel }) {
    Publisher.belongsTo(models.Book, { as: "book", foreignKey: "book_id" });
  }

  static initModel(sequelize: Sequelize) {
    Publisher.init(
      {
        id: {
          type: DataTypes.INTEGER,
          autoIncrement: true,
          primaryKey: true,
        },
        name: {
          type: DataTypes.STRING,
          allowNull: false,
        },
        book_id: {
          type: DataTypes.INTEGER,
          allowNull: false,
          references: {
            model: "books",
            key: "id",
          },
          onDelete: "CASCADE",
        },
      },
      { modelName: "Publisher", paranoid: false, sequelize }
    );
  }
}

export default Publisher;
