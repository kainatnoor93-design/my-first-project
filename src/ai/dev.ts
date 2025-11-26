'use server';
import { config } from 'dotenv';
config();

import '@/ai/flows/medication-information.ts';
import '@/ai/flows/otc-interaction-check.ts';
import '@/ai/flows/diet-plan-flow.ts';
import '@/ai/flows/symptom-checker-flow.ts';
import '@/ai/flows/recipe-finder-flow.ts';
