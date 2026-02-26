import { ApiProperty } from "@nestjs/swagger";

export class HealthResponse {
  @ApiProperty({
    example: "ok",
  })
  public status: string;

  @ApiProperty({
    example: "2025-12-29T17:51:47.076Z",
  })
  public timestamp: string;
}
