export interface EventRecord {
  id: string;
  title: string;
  date: string;
  description?: string;
}

export const EventsModel = {
  list(): EventRecord[] {
    return [];
  },

  create(event: EventRecord): EventRecord {
    return event;
  },

  get(id: string): EventRecord | null {
    return null;
  }
};
