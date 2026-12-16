import { User } from '../../user/model/user.model'
import type { RegisterDTO } from '../dto/auth.dto'
export class AuthRepository {

  async createUser(userData: RegisterDTO) {
    return await User.create(userData)
  }

  async findUserByEmail(email: string) {
    return User.findOne({ email: email })
  };

  async findUserByEmailWithPassword(email: string) {
    return User.findOne({ email }).select('+password')
  }

  async verifyUser(email : string){
    return User.updateOne({email : email},{$set : {isVerified : true}})
  }

    async updatePassword(email : string , newPassword : string){
      return User.updateOne({email:email},{$set:{password : newPassword}})
    }
}


export const authRepository = new AuthRepository()