import { eventBus } from "../../../../common/events/eventBus.js";
import { HttpError } from "../../../../common/errors/httpError.js";
import type { CreateIngredientDto, UpdateIngredientDto } from "../dto/ingredient.dto.js";
import { ingredientEvents } from "../events/ingredient.events.js";
import { IngredientsRepository } from "../repositories/ingredients.repository.js";

export class IngredientsService {
  constructor(private readonly repository = new IngredientsRepository()) {}

  list() {
    return this.repository.findAll();
  }

  async get(id: string) {
    const ingredient = await this.repository.findById(id);

    if (!ingredient) {
      throw new HttpError(404, "Insumo no encontrado");
    }

    return ingredient;
  }

  async create(data: CreateIngredientDto) {
    const ingredient = await this.repository.create(data);
    await eventBus.emit(ingredientEvents.created, ingredient);
    return ingredient;
  }

  async update(id: string, data: UpdateIngredientDto) {
    await this.get(id);
    const ingredient = await this.repository.update(id, data);
    await eventBus.emit(ingredientEvents.updated, ingredient);
    return ingredient;
  }

  async delete(id: string) {
    await this.get(id);
    const ingredient = await this.repository.delete(id);
    await eventBus.emit(ingredientEvents.deleted, { id });
    return ingredient;
  }
}
