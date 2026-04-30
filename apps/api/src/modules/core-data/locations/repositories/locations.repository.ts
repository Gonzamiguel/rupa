import { prisma } from "../../../../common/db/prisma.js";
import type {
  CreateLocationDto,
  CreateWarehouseDto,
  UpdateLocationDto,
  UpdateWarehouseDto,
} from "../dto/location.dto.js";

export class LocationsRepository {
  findWarehouses() {
    return prisma.warehouse.findMany({
      include: {
        locations: true,
      },
      orderBy: {
        nombre: "asc",
      },
    });
  }

  findWarehouseById(id: string) {
    return prisma.warehouse.findUnique({
      where: { id },
      include: {
        locations: true,
      },
    });
  }

  createWarehouse(data: CreateWarehouseDto) {
    return prisma.warehouse.create({
      data,
    });
  }

  updateWarehouse(id: string, data: UpdateWarehouseDto) {
    return prisma.warehouse.update({
      where: { id },
      data,
    });
  }

  deleteWarehouse(id: string) {
    return prisma.warehouse.delete({
      where: { id },
    });
  }

  findLocations() {
    return prisma.location.findMany({
      include: {
        warehouse: true,
        children: true,
      },
      orderBy: {
        nombre: "asc",
      },
    });
  }

  findLocationById(id: string) {
    return prisma.location.findUnique({
      where: { id },
      include: {
        warehouse: true,
        children: true,
      },
    });
  }

  createLocation(data: CreateLocationDto) {
    return prisma.location.create({
      data: {
        warehouseId: data.warehouseId,
        parentId: data.parentId ?? null,
        nombre: data.nombre,
        codigo: data.codigo,
        tipo: data.tipo,
        descripcion: data.descripcion,
      },
    });
  }

  updateLocation(id: string, data: UpdateLocationDto) {
    return prisma.location.update({
      where: { id },
      data: {
        warehouseId: data.warehouseId,
        parentId: data.parentId,
        nombre: data.nombre,
        codigo: data.codigo,
        tipo: data.tipo,
        descripcion: data.descripcion,
      },
    });
  }

  deleteLocation(id: string) {
    return prisma.location.delete({
      where: { id },
    });
  }
}
