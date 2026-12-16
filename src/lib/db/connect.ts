import mongoose from 'mongoose'
import { env } from "../config/env";
mongoose.connect(env.db.url)
    .then(r => console.log("data base connected successfully!"))
    .catch(err => {
        console.log("error connecting database!");
        process.exit(1)
    })