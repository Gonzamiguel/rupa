import { eventBus } from "../../../../common/events/eventBus.js";
import { HttpError } from "../../../../common/errors/httpError.js";
import type { CreateCategoryDto, UpdateCategoryDto } from "../dto/category.dto.js";
import { categoryEvents } from "../events/category.events.js";
import { CategoriesRepository } from "../repositories/categories.repository.js";

export class CategoriesService {
  constructor(private readonly repository = new CategoriesRepository()) {}

  list() {
    return this.repository.findAll();
  }

  async get(id: string) {
    const category = await this.repository.findById(id);

    if (!category) {
      throw new HttpError(404, "Categoria no encontrada");
    }

    return category;
  }

  async create(data: CreateCategoryDto) {
    const category = await this.repository.create(data);
    await eventBus.emit(categoryEvents.created, category);
    return category;
  }

  async update(id: string, data: UpdateCategoryDto) {
    await this.get(id);
    const category = await this.repository.update(id, data);
    await eventBus.emit(categoryEvents.updated, category);
    return category;
  }

  async delete(id: string) {
    await this.get(id);
    const category = await this.repository.delete(id);
    await eventBus.emit(categoryEvents.deleted, { id });
    return category;
  }
}
