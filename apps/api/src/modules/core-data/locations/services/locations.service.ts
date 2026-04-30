import { eventBus } from "../../../../common/events/eventBus.js";
import { HttpError } from "../../../../common/errors/httpError.js";
import type {
  CreateLocationDto,
  CreateWarehouseDto,
  UpdateLocationDto,
  UpdateWarehouseDto,
} from "../dto/location.dto.js";
import { locationEvents } from "../events/location.events.js";
import { LocationsRepository } from "../repositories/locations.repository.js";

export class LocationsService {
  constructor(private readonly repository = new LocationsRepository()) {}

  listWarehouses() {
    return this.repository.findWarehouses();
  }

  async getWarehouse(id: string) {
    const warehouse = await this.repository.findWarehouseById(id);

    if (!warehouse) {
      throw new HttpError(404, "Almacen no encontrado");
    }

    return warehouse;
  }

  async createWarehouse(data: CreateWarehouseDto) {
    const warehouse = await this.repository.createWarehouse(data);
    await eventBus.emit(locationEvents.warehouseCreated, warehouse);
    return warehouse;
  }

  async updateWarehouse(id: string, data: UpdateWarehouseDto) {
    await this.getWarehouse(id);
    const warehouse = await this.repository.updateWarehouse(id, data);
    await eventBus.emit(locationEvents.warehouseUpdated, warehouse);
    return warehouse;
  }

  async deleteWarehouse(id: string) {
    await this.getWarehouse(id);
    const warehouse = await this.repository.deleteWarehouse(id);
    await eventBus.emit(locationEvents.warehouseDeleted, { id });
    return warehouse;
  }

  listLocations() {
    return this.repository.findLocations();
  }

  async getLocation(id: string) {
    const location = await this.repository.findLocationById(id);

    if (!location) {
      throw new HttpError(404, "Ubicacion no encontrada");
    }

    return location;
  }

  async createLocation(data: CreateLocationDto) {
    const location = await this.repository.createLocation(data);
    await eventBus.emit(locationEvents.locationCreated, location);
    return location;
  }

  async updateLocation(id: string, data: UpdateLocationDto) {
    await this.getLocation(id);
    const location = await this.repository.updateLocation(id, data);
    await eventBus.emit(locationEvents.locationUpdated, location);
    return location;
  }

  async deleteLocation(id: string) {
    await this.getLocation(id);
    const location = await this.repository.deleteLocation(id);
    await eventBus.emit(locationEvents.locationDeleted, { id });
    return location;
  }
}
