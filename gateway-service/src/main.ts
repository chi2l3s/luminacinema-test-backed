import { Logger, ValidationPipe } from '@nestjs/common'
import { ConfigService } from '@nestjs/config'
import { NestFactory } from '@nestjs/core'
import { DocumentBuilder, SwaggerModule } from '@nestjs/swagger'
import * as cookieParser from 'cookie-parser'

import { AppModule } from './core/app.module'
import { getCorsConfig, getValidationPipeConfig } from './core/config'
import './observability/tracing'
import { GrpcExceptionFilter } from './shared/filters'

async function bootstrap() {
	const app = await NestFactory.create(AppModule)

	const config = app.get(ConfigService)
	const logger = new Logger()

	app.use(cookieParser(config.getOrThrow<string>('COOKIES_SECRET')))

	app.enableCors(getCorsConfig(config))

	app.useGlobalFilters(new GrpcExceptionFilter())

	app.useGlobalPipes(new ValidationPipe(getValidationPipeConfig()))

	const swaggerConfig = new DocumentBuilder()
		.setTitle('Lumina Cinema API')
		.setDescription('API Gateway for Lumina Cinema microservices')
		.setVersion('1.0.0')
		.addBearerAuth()
		.build()

	const swaggerDocument = SwaggerModule.createDocument(app, swaggerConfig)

	SwaggerModule.setup('/docs', app, swaggerDocument, {
		yamlDocumentUrl: '/openapi.yaml'
	})

	const port = config.getOrThrow<number>('HTTP_PORT')
	const host = config.getOrThrow<string>('HTTP_HOST')

	await app.listen(port)

	logger.log(`🚀 Gateway started: ${host}`)
	logger.log(`📚 Swagger: ${host}/docs`)
}
bootstrap()
