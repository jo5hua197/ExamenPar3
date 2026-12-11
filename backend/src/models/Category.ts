import { Model, DataTypes } from "sequelize";
import sequelizeConnection from "../conf/sequelize.connection.ts";

const sequelize = sequelizeConnection.getSequelize();

interface ICategory extends Model {
    id: number,
    name: string,
    description: string,
    isActive: boolean,
    createdAt: Date,
    updatedAt: Date
}

const Category = sequelize.define<ICategory>(
    "Category",
    {
        id: {
            type: DataTypes.INTEGER,
            primaryKey: true,
            autoIncrement: true,
        },
        name: {
            type: DataTypes.STRING(255),
            allowNull: false,
            unique: true,
            // quita espacios de los extremos antes de guardar
            set(value: unknown) {
                this.setDataValue('name', typeof value === 'string' ? value.trim() : value);
            },
            validate: {
                notEmpty: true,
                len: [1, 255],
            },
        },
        description: {
            type: DataTypes.STRING(255),
            allowNull: false,
            set(value: unknown) {
                this.setDataValue('description', typeof value === 'string' ? value.trim() : value);
            },
            validate: {
                notEmpty: true,
            },
        },
        isActive: {
            type: DataTypes.BOOLEAN,
            defaultValue: true,
        },
    },
    { timestamps: true },
);

export default Category;
