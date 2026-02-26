import {
	TelegramCompleteRequest,
	TelegramCompleteResponse
} from '@lumina-cinema/contracts/gen/ts/auth'
import { Telegraf } from 'telegraf'

import { authClient } from '@/infrastructure/grpc/auth.client'
import { TelegrafContext } from '@/shared/interfaces'
import { callUnary } from '@/shared/util'

export function registerContactHandler(bot: Telegraf<TelegrafContext>) {
	bot.on('contact', async ctx => {
		const phone = ctx.message.contact.phone_number

		if (!ctx.chat.id || !ctx.session.id)
			return ctx.reply(
				'Произошла ошибка. Пожалуйста, разнеси себе еблище'
			)

		const request: TelegramCompleteRequest = {
			sessionId: ctx.session.id,
			phone
		}

		const { sessionId } = await callUnary<TelegramCompleteResponse>(
			authClient.telegramComplete.bind(authClient),
			request
		)

		await ctx.reply('Регистрация успешно завершена', {
			reply_markup: {
				inline_keyboard: [
					[
						{
							text: 'Вернуться на сайт',
							url: `https://lumina.ru/auth/tg-finalize?sessionId=${sessionId}`
						}
					]
				],
				remove_keyboard: true
			}
		})
	})
}
