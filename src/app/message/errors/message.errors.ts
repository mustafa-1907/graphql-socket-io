import { AppError } from '../../../pkgs/error/error';

export const receiverNotFound = new AppError("Receiver Not Found!", 404)
export const cannotMessageYourself = new AppError("You can't send a message to yourself!", 400)
