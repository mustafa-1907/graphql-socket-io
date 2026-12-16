import { container } from 'tsyringe'
import { AuthController } from '../../app/auth/controller/auth.controller'
import { AuthService } from '../../app/auth/services/auth.service'
import { AuthRepository } from '../../app/auth/repository/auth.repository'
import { AuthRouter } from '../../app/auth/auth.route'
import { TOKENS } from './tokens'


// Controllers
container.registerSingleton(TOKENS.AuthController, AuthController)


// Services
container.registerSingleton("AuthService", AuthService)



// Repository
container.registerSingleton("AuthRepository", AuthRepository)


// Routers
container.registerSingleton("AuthRouter", AuthRouter)
