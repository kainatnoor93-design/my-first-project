'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/medication-information.ts';
import '@/ai/flows/otc-interaction-check.ts';
