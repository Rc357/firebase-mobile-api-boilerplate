import { logger } from "firebase-functions";
import { onSchedule } from "firebase-functions/v2/scheduler";

export const dailyMaintenance = onSchedule(
  {
    schedule: "every day 03:00",
    timeZone: "Asia/Manila",
  },
  () => {
    logger.info("Daily maintenance task ran.");
  },
);
