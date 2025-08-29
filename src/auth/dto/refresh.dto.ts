import { ApiProperty } from '@nestjs/swagger';
import { IsInt, IsString, MinLength } from 'class-validator';

export class RefreshDto {
  @ApiProperty()
  @IsInt()
  userId: number;

  @ApiProperty({ minLength: 10 })
  @IsString()
  @MinLength(10)
  refreshToken: string;
}
