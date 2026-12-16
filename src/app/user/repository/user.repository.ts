import { User } from '../model/user.model'

export class UserRepository {

    async findUserById(id: string) {
        return User.findById(id)
    }
}

export const userRepository = new UserRepository()
