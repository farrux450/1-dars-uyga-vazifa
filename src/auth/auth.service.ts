import { BadRequestException, Injectable } from '@nestjs/common';
import { CreateAuthDto, LoginAuthDto } from './dto/create-auth.dto';


@Injectable()
export class AuthService {
  private usersList: any = [
    {
      id: 1,
      username: "Farrux",
      email: "farruxzznn@gmail.com",
      password: "farrux321",
    },
    {
      id: 2,
      username: "ali",
      email: "ali@gmail.com",
      password: "ali321",
    }
  ]
  async register(createAuthDto: CreateAuthDto) {
    const { email } = createAuthDto

    const foundedUser = this.usersList.find(user => user.email === email)

    if (foundedUser) throw new BadRequestException("User already exists")

    this.usersList.push({ createAuthDto })
    return { message: "registered" }
  }

  async login(LoginAuthDto: LoginAuthDto) {
    const { email } = LoginAuthDto

    const foundedUser = this.usersList.find(user => user.email === email)

    if (!foundedUser) throw new BadRequestException("User not found")

    return { message: "Success", token: btoa(foundedUser.username)}
  }
}
