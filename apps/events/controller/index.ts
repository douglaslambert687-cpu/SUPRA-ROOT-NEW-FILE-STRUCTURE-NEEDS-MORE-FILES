import { EventsModel, EventRecord } from "../model";
import { EventsUI } from "../ui";
import { Platform } from "../../../platform";

export const EventsController = {
  list() {
    const events = EventsModel.list();
    return EventsUI.renderList();
  },

  create(event: EventRecord) {
    const created = EventsModel.create(event);

    Platform.realtime.publish(
      Platform.realtime.channels.events.created,
      created
    );

    return EventsUI.renderCreate();
  },

  view(id: string) {
    const event = EventsModel.get(id);
    return EventsUI.renderView(id);
  }
};
