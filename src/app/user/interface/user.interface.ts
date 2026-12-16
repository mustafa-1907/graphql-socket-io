export enum EGender {
    MALE = "male",
    FEMALE = "female",
    OTHER = 'other'
}
export enum ERole {
    USER = "user",
    ADMIN = "admin"
}

export interface IUser {
    firstName: string,
    lastName: string,
    fullName: string,

    email: string,
    password: string,
    dateOfBirth: Date,
    gender: EGender,
    role: ERole,
    profilePicture: string,
    isVerified: boolean,
    isDeleted: boolean,
    isActive: boolean,
}