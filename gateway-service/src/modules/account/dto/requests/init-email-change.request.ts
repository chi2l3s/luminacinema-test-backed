import { ApiProperty } from "@nestjs/swagger";
import { IsEmail, IsNotEmpty } from "class-validator";

export class InitEmailChangeRequest {
    @ApiProperty({
        example: 'noobg1pt@lumina.ru'
    })
    @IsNotEmpty()
    @IsEmail()
    public email: string
}