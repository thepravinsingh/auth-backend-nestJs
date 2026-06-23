import { BadRequestException, Injectable } from '@nestjs/common';
import { RegisterUserDto } from 'src/auth/dto/registerUser.dto';
import { User } from './schemas/user.schema';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';

@Injectable()
export class UserService {
    constructor(@InjectModel(User.name) private userModel: Model<User>) { }
    async createUser(registerUserDto: RegisterUserDto) {
        try {
            return await this.userModel.create({
                fName: registerUserDto.fname,
                lName: registerUserDto.lname,
                email: registerUserDto.email,
                password: registerUserDto.password
            })
        } catch (error: any) {
            const DUPLICATE_KEY_ERROR_CODE = 11000
            if (error.code === DUPLICATE_KEY_ERROR_CODE) {
                throw new BadRequestException('Email already exists')
            }
            throw error
        }
    }

    async getUserById(id: string) {
        return await this.userModel.findOne({ _id: id }).exec()
    }
}