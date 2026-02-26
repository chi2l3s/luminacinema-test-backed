import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'
import { LoggerModule } from 'nestjs-pino'

import {
	databaseEnv,
	grpcEnv,
	passportEnv,
	redisEnv,
	rmqEnv,
	telegramEnv
} from '@/config'

import { MessagingModule } from './infrastructure/messaging/messaging.module'
import { PrismaModule } from './infrastructure/prisma/prisma.module'
import { RedisModule } from './infrastructure/redis/redis.module'
import { AccountModule } from './modules/account/account.module'
import { AuthModule } from './modules/auth/auth.module'
import { OtpModule } from './modules/otp/otp.module'
import { TelegramModule } from './modules/telegram/telegram.module'
import { TokenModule } from './modules/token/token.module'
import { UsersModule } from './modules/users/users.module'
import { ObservabilityModule } from './observability/observability.module'

const nodeEnv = process.env.NODE_ENV ?? 'development'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: [
				`.env.${nodeEnv}.local`,
				`.env.${nodeEnv}`,
				'.env'
			],
			load: [
				databaseEnv,
				grpcEnv,
				passportEnv,
				redisEnv,
				rmqEnv,
				telegramEnv
			]
		}),
		LoggerModule.forRoot({
			pinoHttp: {
				level: process.env.LOG_LEVEL,
				transport: {
					target: 'pino/file',
					options: {
						destination: '/var/log/service/auth/auth.log',
						mkdir: true
					}
				},
				messageKey: 'msg',
				customProps: () => ({
					service: 'auth-service'
				})
			}
		}),
		PrismaModule,
		RedisModule,
		AuthModule,
		OtpModule,
		AccountModule,
		TelegramModule,
		TokenModule,
		MessagingModule,
		ObservabilityModule,
		UsersModule
	]
})
export class AppModule {}
