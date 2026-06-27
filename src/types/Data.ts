import type { Schedule } from "./Schedule";
import type { Location } from "./Location";

export type Data = {
  schedules: Array<Schedule>;
  locations: Array<Location>;
};
