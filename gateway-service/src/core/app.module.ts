import { PassportModule } from '@lumina-cinema/passport'
import { Module } from '@nestjs/common'
import { ConfigModule, ConfigService } from '@nestjs/config'
import { AccountModule } from 'src/modules/account/account.module'
import { AuthModule } from 'src/modules/auth/auth.module'
import { CategoryModule } from 'src/modules/category/category.module'
import { MovieModule } from 'src/modules/movie/movie.module'
import { UsersModule } from 'src/modules/users/users.module'
import { ObservabilityModule } from 'src/observability/observability.module'

import { AppController } from './app.controller'
import { AppService } from './app.service'
import { getPassportConfig } from './config'

const nodeEnv = process.env.NODE_ENV ?? 'development'

@Module({
	imports: [
		ConfigModule.forRoot({
			isGlobal: true,
			envFilePath: [`.env.${nodeEnv}.local`, `.env.${nodeEnv}`, '.env']
		}),
		PassportModule.registerAsync({
			useFactory: getPassportConfig,
			inject: [ConfigService]
		}),
		ObservabilityModule,
		AuthModule,
		AccountModule,
		UsersModule,
		MovieModule,
		CategoryModule
	],
	controllers: [AppController],
	providers: [AppService]
})
export class AppModule {}
