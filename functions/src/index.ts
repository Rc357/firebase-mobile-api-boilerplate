import "./config/options.js";

import { onRequest } from "firebase-functions/v2/https";

import { healthApi } from "./api/health.js";
import { getMyProfileApi, updateMyProfileApi } from "./api/users.js";
import { sendNotificationApi } from "./api/notifications.js";
import { dailyMaintenance } from "./tasks/dailyMaintenance.js";
import {
  createUserPrivateMetadata,
  onUserProfileWritten,
} from "./triggers/firestore.js";

export const health = onRequest(healthApi);
export const getMyProfile = onRequest(getMyProfileApi);
export const updateMyProfile = onRequest(updateMyProfileApi);
export const sendNotification = onRequest(sendNotificationApi);

export {
  createUserPrivateMetadata,
  dailyMaintenance,
  onUserProfileWritten,
};
