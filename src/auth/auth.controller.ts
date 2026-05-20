import { Body, Controller, Get, Post, Request, UseGuards } from '@nestjs/common';
import { AuthService } from './auth.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import { AuthGuard } from './auth.guard';
import { UserService } from 'src/user/user.service';


@Controller('auth')
export class AuthController {
    constructor(
        private readonly authService: AuthService,
        private readonly userService: UserService,
    ) { }
    @Post('register')
    async register(@Body() registerUserDto: RegisterUserDto) {
        const token = await this.authService.registerUser(registerUserDto)
        return { access_token: token }
    }

    @Post('login')
    async login() {
        // 1. Receive email and password
        // 2. Match the email and password
        // 3. Generate JWT token
    }

    @UseGuards(AuthGuard)
    @Get('profile')
    async getProfile(@Request() req) {
        const userId = req.user.sub;
         const user = await this.userService.getUserById(userId)
         return{
            message:"Profile",
            user
         }
    }
}
