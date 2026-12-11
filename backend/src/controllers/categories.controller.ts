import type { Request, Response } from "express";
import { UniqueConstraintError, ValidationError } from "sequelize";
import { Category } from "../models/index.ts";

export class CategoryController {
  public async getCategories(req: Request, res: Response) {
    try {
      const limit = Number(req.query.limit ?? 10);
      const page = Number(req.query.page ?? 1);
      const offset = (page - 1) * limit;

      // la paginación se hace en MySQL (LIMIT / OFFSET)
      const { rows, count } = await Category.findAndCountAll({
        attributes: ['id', 'name', 'description'],
        order: [['id', 'ASC']],
        limit,
        offset,
      });

      res.status(200).json({
        categories: rows,
        page,
        limit,
        total: count,
        totalPages: Math.ceil(count / limit),
      });
    } catch (error) {
      res.status(500).json({ message: "internal server error" });
    }
  }

  public async createCategory(req: Request, res: Response) {
    try {
      const { name, description } = req.body;

      const exists = await Category.findOne({ where: { name } });
      if (exists) {
        return res.status(409).json({ message: "category already exists" });
      }

      const category = await Category.create({ name, description });
      res.status(201).json({
        id: category.id,
        name: category.name,
        description: category.description,
      });
    } catch (error) {
      // por si dos peticiones llegan al mismo tiempo
      if (error instanceof UniqueConstraintError) {
        return res.status(409).json({ message: "category already exists" });
      }
      if (error instanceof ValidationError) {
        return res.status(400).json({ errors: error.errors.map(e => ({ path: e.path, msg: e.message })) });
      }
      res.status(500).json({ message: "internal server error" });
    }
  }
}
