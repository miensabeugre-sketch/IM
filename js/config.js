// js/config.js
import { Client, Account, Databases, Storage, Realtime } from 'https://cdn.jsdelivr.net/npm/appwrite@13.0.0/+esm';

const client = new Client()
    .setEndpoint('https://cloud.appwrite.io/v1') // Ton Endpoint
    .setProject('TON_PROJECT_ID'); // Remplace par ton ID

export const account = new Account(client);
export const databases = new Databases(client);
export const storage = new Storage(client);
export const app_version = "1.0.0";

// IDs de tes collections (à créer dans Appwrite)
export const DB_ID = "main_db";
export const CHAT_COLLECTION = "messages";
export const SETTINGS_COLLECTION = "settings";