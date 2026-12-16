import { z } from 'zod'
import { AppError } from "../../pkgs/error/error.js";
import { ZodType } from 'zod'
export const validateData = <T>(dto: ZodType<T>, bodyData: unknown) : T =>  {
    const result = z.safeParse(dto, bodyData);
    if (result.success === false) {
        // return result.error;
        const errMessage = result.error.issues.map(i => `${i.path.map(String).join('.')} : ${i.message}`)
        console.log("result: ",);
        throw new AppError(errMessage.join(` - `), 400)
    }
    return result.data;
}