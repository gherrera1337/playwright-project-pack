import { defineConfig, devices } from '@playwright/test';
 
import * as dotenv from 'dotenv';
 
// Load environment variables
 
dotenv.config();
 
export default defineConfig({
 
use: {
 
baseURL: process.env.BASE_URL,
 
},
 
});