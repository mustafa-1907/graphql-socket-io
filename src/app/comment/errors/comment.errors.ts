import { AppError } from '../../../pkgs/error/error';

export const commentNotFound = new AppError("Comment Not Found!", 404)
export const notCommentOwner = new AppError("You are not the owner of this comment!", 403)
export const notAllowedToDeleteComment = new AppError("Only the comment owner or the post owner can delete this comment!", 403)
