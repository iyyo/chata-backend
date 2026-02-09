import { ApiProperty } from '@nestjs/swagger';
import { IsNotEmpty, IsString } from 'class-validator';

export class LoginDto {
  @ApiProperty({
    description: '用户邮箱或用户名',
    example: 'user@example.com',
  })
  @IsString({ message: '登录凭证必须是字符串' })
  @IsNotEmpty({ message: '登录凭证不能为空' })
  credential: string;

  @ApiProperty({
    description: '密码',
    example: 'Password123!',
  })
  @IsString({ message: '密码必须是字符串' })
  @IsNotEmpty({ message: '密码不能为空' })
  password: string;
}
