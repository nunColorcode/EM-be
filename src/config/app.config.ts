import { registerAs } from '@nestjs/config';

export default registerAs('app', () => ({
    nodeEnv: process.env.NODE_ENV || 'development',
    name: process.env.APP_NAME || 'em-be',
    port: parseInt(process.env.APP_PORT || '3000', 10),
    apiVersion: process.env.API_VERSION || 'v1',
}));
