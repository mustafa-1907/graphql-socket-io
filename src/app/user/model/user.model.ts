import { model, Schema } from 'mongoose';
import { hashPassword } from '../../../pkgs/utils/hash'
import { ERole, EGender, IUser } from '../../user/interface/user.interface'

const strip = (doc: any, ret: any) => {
  delete ret.password;
  delete ret.__v;
  return ret;
};

const userSchema = new Schema<IUser>({
    firstName: {
        type: String,
        required: [true, 'First Name is required!'],
        minLength: [3, 'First Name must be at least 3 characters long!'],
        maxLength: [50, 'First Name must be at most 50 characters long!'],
        trim: true,
    },
    lastName: {
        type: String,
        required: [true, 'Last Name is required!'],
        minLength: [3, 'Last Name must be at least 3 characters long!'],
        maxLength: [50, 'Last Name must be at most 50 characters long!'],
        trim: true,
    },
    email: {
        type: String,
        required: [true, 'Email is required!'],
        unique: true,
        match: [/\S+@\S+\.\S+/, 'Email is invalid!'],
        lowercase: true,
        trim: true,
    },
    password: {
        type: String,
        required: [true, 'Password is required!'],
        minLength: [6, 'Password must be at least 6 characters long!'],
        select: false,
    },
    dateOfBirth: {
        type: Date,
        required: [true, 'Date of Birth is required!'],
    },
    gender: {
        type: String,
        enum: Object.values(EGender),
        default: EGender.OTHER,
        required: true,
    },
    role: {
        type: String,
        enum: Object.values(ERole),
        default: ERole.USER,
    },
    profilePicture: String,

    isVerified: {
        type: Boolean,
        default: false,
    },
    isActive: {
        type: Boolean,
        default: false,
    },
    isDeleted: {
        type: Boolean,
        default: false,
    },
}, {
    virtuals: {
        fullName: {
            get: function (this: IUser): string {
                return `${this.firstName} ${this.lastName}`;
            }
        },
    },
    toObject: { virtuals: true , transform : strip},
    toJSON: { virtuals: true , transform : strip }
});


userSchema.virtual("age").get(function () {
    const today = new Date();
    const birthDate = this.dateOfBirth;

    let age = today.getFullYear() - birthDate.getFullYear();

    const monthDiff = today.getMonth() - birthDate.getMonth();

    if (
        monthDiff < 0 ||
        (monthDiff === 0 && today.getDate() < birthDate.getDate())
    ) {
        age--;
    }

    return age;
});

userSchema.virtual("isBirthday").get(function () {
    const today = new Date();
    const birthDate = this.dateOfBirth;

    const isLeapYear =
        today.getFullYear() % 4 === 0 &&
        (today.getFullYear() % 100 !== 0 ||
            today.getFullYear() % 400 === 0);

    if (birthDate.getMonth() === 1 && birthDate.getDate() === 29) {
        if (isLeapYear) {
            return today.getMonth() === 1 && today.getDate() === 29;
        }

        return today.getMonth() === 2 && today.getDate() === 1;
    }

    return (
        today.getMonth() === birthDate.getMonth() &&
        today.getDate() === birthDate.getDate()
    );
});

// hash password before saving
userSchema.pre("save", async function () {
    if (!this.isModified("password")) return;

    this.password = await hashPassword(this.password);
});

export const User = model('User', userSchema);

