import { AppError } from '../../../pkgs/error/error';

export const postNotFound = new AppError("Post Not Found!", 404)
export const notPostOwner = new AppError("You are not the owner of this post!", 403)
