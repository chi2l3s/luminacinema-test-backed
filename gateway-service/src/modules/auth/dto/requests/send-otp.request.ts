import { ApiProperty } from "@nestjs/swagger";
import { IsEnum, IsString, Validate } from "class-validator";
import { IdentifierValidator } from "src/shared/validators";

export class SendOtpRequest {
  @ApiProperty({
    example: "88005553535",
  })
  @IsString()
  @Validate(IdentifierValidator)
  public identifier: string;

  @ApiProperty({
    example: "phone",
    enum: ["phone", "email"],
  })
  @IsEnum(["phone", "email"])
  public type: "phone" | "email";
}
