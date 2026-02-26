import { ApiProperty } from "@nestjs/swagger";
import { IsNotEmpty, IsString } from "class-validator";

export class TelegramVerifyRequest {
    @ApiProperty({
        example: 'eyJpZCI6MjExMzgxOTI0NCwiZmlyc3RfbmFtZSI6InRoZWZy...'
    })
    @IsString()
    @IsNotEmpty()
    public tgAuthResult: string
}