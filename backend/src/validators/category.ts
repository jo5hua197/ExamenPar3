import { body } from "express-validator";

export const createCategoryValidator = [
    body('name')
        .exists().withMessage('name is required').bail()
        .isString().withMessage('name must be a string').bail()
        .trim()
        .isLength({ min: 1, max: 255 }).withMessage('name must have between 1 and 255 characters'),
    body('description')
        .exists().withMessage('description is required').bail()
        .isString().withMessage('description must be a string').bail()
        .trim()
        .isLength({ min: 1, max: 255 }).withMessage('description must have between 1 and 255 characters'),
];
