import { z } from 'zod'

export const objectIdDto = z.string().regex(/^[a-f\d]{24}$/i, 'Invalid id')
