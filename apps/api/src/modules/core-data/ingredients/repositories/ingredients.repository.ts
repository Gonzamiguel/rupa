import { prisma } from "../../../../common/db/prisma.js";
import type { CreateIngredientDto, UpdateIngredientDto } from "../dto/ingredient.dto.js";

export class IngredientsRepository {
  findAll() {
    return prisma.ingredient.findMany({
      include: {
        category: true,
      },
      orderBy: {
        nombre: "asc",
      },
    });
  }

  findById(id: string) {
    return prisma.ingredient.findUnique({
      where: { id },
      include: {
        category: true,
      },
    });
  }

  create(data: CreateIngredientDto) {
    return prisma.ingredient.create({
      data: {
        nombre: data.nombre,
        descripcion: data.descripcion,
        unidadBase: data.unidadBase,
        rendimientoTermicoEsperado: data.rendimientoTermicoEsperado,
        costoReferencial: data.costoReferencial,
        categoryId: data.categoryId,
      },
    });
  }

  update(id: string, data: UpdateIngredientDto) {
    return prisma.ingredient.update({
      where: { id },
      data,
    });
  }

  delete(id: string) {
    return prisma.ingredient.delete({
      where: { id },
    });
  }
}
