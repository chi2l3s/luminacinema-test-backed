import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsNumberString, Length, Matches } from 'class-validator'

export class ConfirmPhoneChangeRequest {
	@ApiProperty({
		example: '88005553535'
	})
	@IsNotEmpty()
	@Matches(/^\+?\d{10,15}$/)
	public phone: string

	@ApiProperty({
		example: '123456'
	})
	@IsNumberString()
	@IsNotEmpty()
	@Length(6)
	public code: string
}
