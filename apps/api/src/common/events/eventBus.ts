type DomainEvent<TPayload = unknown> = {
  name: string;
  payload: TPayload;
  occurredAt: string;
};

type EventHandler = (event: DomainEvent) => void | Promise<void>;

class EventBus {
  private readonly handlers = new Map<string, EventHandler[]>();

  on(eventName: string, handler: EventHandler) {
    const handlers = this.handlers.get(eventName) ?? [];
    handlers.push(handler);
    this.handlers.set(eventName, handlers);
  }

  async emit<TPayload>(name: string, payload: TPayload) {
    const event: DomainEvent<TPayload> = {
      name,
      payload,
      occurredAt: new Date().toISOString(),
    };

    const handlers = this.handlers.get(name) ?? [];

    await Promise.all(handlers.map((handler) => handler(event)));
  }
}

export const eventBus = new EventBus();
