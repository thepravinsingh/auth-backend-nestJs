import { Injectable } from '@nestjs/common';
import { UserService } from 'src/user/user.service';
import { RegisterUserDto } from './dto/registerUser.dto';
import bcrypt from 'bcrypt';
import { JwtService } from '@nestjs/jwt';

@Injectable()
export class AuthService {
    constructor(
        private readonly userService: UserService,
        private jwtService: JwtService
    ) { }
    async registerUser(registerUserDto: RegisterUserDto) {
        // Logic for user register 
        // 1. Check if email already exists
        // 2. Hash the password
        // 3. Store the user into database
        // 4. Generate jwt token
        // 5. Send token in response

        const SaltRound = 10
        const hash = await bcrypt.hash(registerUserDto.password, SaltRound)

        const user = await this.userService.createUser({ ...registerUserDto, password: hash })
        const payload = { sub: user._id, email: user.email, role: user.role }
        const token = await this.jwtService.signAsync(payload)
        return token;
    }
}
