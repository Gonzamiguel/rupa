import { prisma } from "../../../../common/db/prisma.js";
import type { CreateRecipeDto, UpdateRecipeDto } from "../dto/recipe.dto.js";

export class RecipesRepository {
  findAll() {
    return prisma.recipe.findMany({
      include: {
        items: {
          include: {
            ingredient: true,
          },
        },
      },
      orderBy: {
        nombre: "asc",
      },
    });
  }

  findById(id: string) {
    return prisma.recipe.findUnique({
      where: { id },
      include: {
        items: {
          include: {
            ingredient: true,
          },
        },
      },
    });
  }

  create(data: CreateRecipeDto) {
    return prisma.recipe.create({
      data: {
        nombre: data.nombre,
        descripcion: data.descripcion,
        porcionesObjetivo: data.porcionesObjetivo,
        items: {
          create: data.items,
        },
      },
      include: {
        items: true,
      },
    });
  }

  update(id: string, data: UpdateRecipeDto) {
    return prisma.recipe.update({
      where: { id },
      data: {
        nombre: data.nombre,
        descripcion: data.descripcion,
        porcionesObjetivo: data.porcionesObjetivo,
        ...(data.items
          ? {
              items: {
                deleteMany: {},
                create: data.items,
              },
            }
          : {}),
      },
      include: {
        items: true,
      },
    });
  }

  delete(id: string) {
    return prisma.recipe.delete({
      where: { id },
    });
  }
}
