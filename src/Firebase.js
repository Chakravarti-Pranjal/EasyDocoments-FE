// firebase.js
import { initializeApp } from "firebase/app";
import { getAnalytics, logEvent } from "firebase/analytics";

import { VITE_Firebase_API_Key } from "./config";
import { VITE_Firebase_authDomain } from "./config";
import { VITE_Firebase_projectId } from "./config";
import { VITE_Firebase_storageBucket } from "./config";
import { VITE_Firebase_messagingSenderId } from "./config";
import { VITE_Firebase_appId } from "./config";
import { VITE_Firebase_measurementId } from "./config";

// Your web app's Firebase configuration

const firebaseConfig = {
  apiKey: VITE_Firebase_API_Key,
  authDomain: VITE_Firebase_authDomain,
  projectId: VITE_Firebase_projectId,
  storageBucket: VITE_Firebase_storageBucket,
  messagingSenderId: VITE_Firebase_messagingSenderId,
  appId: VITE_Firebase_appId,
  measurementId: VITE_Firebase_measurementId,
};

// Initialize Firebase
const app = initializeApp(firebaseConfig);

const analytics = getAnalytics(app);

export { app, analytics, logEvent };
