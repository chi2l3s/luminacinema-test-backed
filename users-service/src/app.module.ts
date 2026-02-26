import { Module } from '@nestjs/common'
import { ConfigModule } from '@nestjs/config'

import { DatabaseModule } from './infrastructure/database/database.module'
import { UsersModule } from './modules/users/users.module'

const nodeEnv = process.env.NODE_ENV ?? 'development'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: [`.env.${nodeEnv}.local`, `.env.${nodeEnv}`, '.env']
		}),
		DatabaseModule,
		UsersModule
	]
})
export class AppModule {}
