import { builderWallMeetupArchive } from "./builder-wall-data";
import { getEventsCatalog } from "./meetup-events";

export async function getBuilderWallMeetupEvents() {
  const liveEvents = await getEventsCatalog();
  const liveIds = new Set(liveEvents.map((event) => event.id));

  return [
    ...liveEvents,
    ...builderWallMeetupArchive
      .filter((event) => !liveIds.has(event.id))
      .map((event) => ({
        ...event,
        link: `https://www.meetup.com/aws-sbg-at-atria-inst-of-tech/events/${event.id}/`,
      })),
  ];
}
