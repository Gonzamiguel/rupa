import { eventBus } from "../../../../common/events/eventBus.js";
import { HttpError } from "../../../../common/errors/httpError.js";
import type { CreateRecipeDto, UpdateRecipeDto } from "../dto/recipe.dto.js";
import { recipeEvents } from "../events/recipe.events.js";
import { RecipesRepository } from "../repositories/recipes.repository.js";

export class RecipesService {
  constructor(private readonly repository = new RecipesRepository()) {}

  list() {
    return this.repository.findAll();
  }

  async get(id: string) {
    const recipe = await this.repository.findById(id);

    if (!recipe) {
      throw new HttpError(404, "Receta no encontrada");
    }

    return recipe;
  }

  async create(data: CreateRecipeDto) {
    const recipe = await this.repository.create(data);
    await eventBus.emit(recipeEvents.created, recipe);
    return recipe;
  }

  async update(id: string, data: UpdateRecipeDto) {
    await this.get(id);
    const recipe = await this.repository.update(id, data);
    await eventBus.emit(recipeEvents.updated, recipe);
    return recipe;
  }

  async delete(id: string) {
    await this.get(id);
    const recipe = await this.repository.delete(id);
    await eventBus.emit(recipeEvents.deleted, { id });
    return recipe;
  }
}
