import { ApiProperty } from '@nestjs/swagger'
import { IsNotEmpty, IsString } from 'class-validator'

export class TelegramFinalizeRequest {
	@ApiProperty({
		example: '89db39d3fe33aef8577fe6e9bd89c9a5'
	})
	@IsString()
	@IsNotEmpty()
	public sessionId: string
}
