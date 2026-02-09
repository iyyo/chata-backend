import { registerAs } from '@nestjs/config';
import { JwtModuleOptions } from '@nestjs/jwt';

export default registerAs(
  'jwt',
  (): JwtModuleOptions => ({
    secret: process.env.JWT_SECRET || 'default_secret_change_in_production',
    signOptions: {
      expiresIn: process.env.JWT_EXPIRES_IN || '7d',
    },
  }),
);
