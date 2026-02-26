import { ApiProperty } from '@nestjs/swagger'

export class GetMeResponse {
	@ApiProperty({
		example: 'dRTAzSJkgUjA_dELq0nma'
	})
	public id: string

	@ApiProperty({
		example: 'Nikolay Semenov'
	})
	public name: string

	@ApiProperty({
		example: 'nikolay.semenov@mylumina.ru'
	})
	public email: string

	@ApiProperty({
		example: '88005553535'
	})
	public phone: string

	@ApiProperty({
		example:
			'https://cdn.mylumina.ru/users/99cbac892e16178560ab0b6d967ff655ee4ce615477d8ed0906e36f5956b03c4'
	})
	public avatar: string
}
