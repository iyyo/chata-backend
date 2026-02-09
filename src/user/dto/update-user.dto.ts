import { ApiProperty, PartialType } from '@nestjs/swagger';
import { IsOptional, IsString, MaxLength, MinLength } from 'class-validator';
import { CreateUserDto } from './create-user.dto';

export class UpdateUserDto extends PartialType(CreateUserDto) {
  @ApiProperty({
    description: '用户名',
    example: 'john_doe',
    required: false,
    minLength: 3,
    maxLength: 50,
  })
  @IsOptional()
  @IsString({ message: '用户名必须是字符串' })
  @MinLength(3, { message: '用户名长度不能少于3个字符' })
  @MaxLength(50, { message: '用户名长度不能超过50个字符' })
  username?: string;

  @ApiProperty({
    description: '用户头像 URL',
    example: 'https://example.com/avatar.jpg',
    required: false,
    maxLength: 255,
  })
  @IsOptional()
  @IsString({ message: '头像 URL 必须是字符串' })
  @MaxLength(255, { message: '头像 URL 长度不能超过255个字符' })
  avatar?: string;
}
