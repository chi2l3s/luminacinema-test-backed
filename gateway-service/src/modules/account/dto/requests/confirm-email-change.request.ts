import { ApiProperty } from '@nestjs/swagger'
import { IsEmail, IsNotEmpty, IsNumberString, Length } from 'class-validator'

export class ConfirmEmailChangeRequest {
	@ApiProperty({
		example: 'noobg1pt@lumina.ru'
	})
	@IsNotEmpty()
	@IsEmail()
	public email: string

	@ApiProperty({
		example: '123456'
	})
	@IsNumberString()
	@IsNotEmpty()
	@Length(6)
	public code: string
}
