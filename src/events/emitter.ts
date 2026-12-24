export type NepaliInputEvent = "transliterate" | "modeChange" | "toggle";
export type EventCallback = (...args: unknown[]) => void;

export class EventEmitter {
  private listeners: Map<NepaliInputEvent, Set<EventCallback>> = new Map();

  public on(event: NepaliInputEvent, callback: EventCallback): () => void {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, new Set());
    }
    this.listeners.get(event)!.add(callback);
    return () => this.off(event, callback);
  }

  public off(event: NepaliInputEvent, callback: EventCallback): void {
    this.listeners.get(event)?.delete(callback);
  }

  public emit(event: NepaliInputEvent, ...args: unknown[]): void {
    this.listeners.get(event)?.forEach((fn) => {
      try {
        fn(...args);
      } catch (err) {
        console.error(`Error in EventEmitter '${event}' listener:`, err);
      }
    });
  }

  public clear(): void {
    this.listeners.clear();
  }
}
