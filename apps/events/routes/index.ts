import { EventsUI } from "../ui";

export const EventsRoutes = {
  list() {
    return EventsUI.renderList();
  },

  create() {
    return EventsUI.renderCreate();
  },

  view(id: string) {
    return EventsUI.renderView(id);
  }
};
