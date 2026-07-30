import { Queue, Worker } from 'bullmq';
import { sendEmail } from './lib/sendEmail.js';
import Redis from "ioredis";

export const redis = new Redis({ maxRetriesPerRequest: null});
const worker = new Worker("email",async(job)=>{
    const email = job.data.email
    await sendEmail(email)
},{connection:redis})