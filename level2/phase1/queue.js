import { Queue } from 'bullmq';
import Redis from 'ioredis';

let redis = new Redis( {maxRetriesPerRequest: null})
const emailQueue = new Queue('email',{connection:redis});

export default emailQueue