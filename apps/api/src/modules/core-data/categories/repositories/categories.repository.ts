import { prisma } from "../../../../common/db/prisma.js";
import type { CreateCategoryDto, UpdateCategoryDto } from "../dto/category.dto.js";

export class CategoriesRepository {
  findAll() {
    return prisma.category.findMany({
      include: {
        children: true,
      },
      orderBy: {
        nombre: "asc",
      },
    });
  }

  findById(id: string) {
    return prisma.category.findUnique({
      where: { id },
      include: {
        children: true,
      },
    });
  }

  create(data: CreateCategoryDto) {
    return prisma.category.create({
      data: {
        nombre: data.nombre,
        descripcion: data.descripcion,
        parentId: data.parentId ?? null,
      },
    });
  }

  update(id: string, data: UpdateCategoryDto) {
    return prisma.category.update({
      where: { id },
      data: {
        nombre: data.nombre,
        descripcion: data.descripcion,
        ...(data.parentId !== undefined ? { parentId: data.parentId } : {}),
      },
    });
  }

  delete(id: string) {
    return prisma.category.delete({
      where: { id },
    });
  }
}
