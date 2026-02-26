import { createBot } from './modules/bot/bot.factory'

async function bootstrap() {
	try {
		const bot = createBot()

		bot.launch()

		console.log('Telegram bot started')
	} catch (err) {
		console.error('Failed to start bot: ', err)

		process.exit(1)
	}
}

bootstrap()
