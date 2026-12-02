import multer from "multer";
import path from "node:path"
import { fileURLToPath } from "node:url"

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

export const publicFolder = path.resolve(__dirname, "../public")

const storage = multer.diskStorage({
    destination: (request, file, cb) => {
        cb(null, publicFolder)
    },
    filename: (request, file, cb) => {
    
        const uniqueSuffix = Date.now() + "-" + Math.random(Math.random() * 987456321)
        const extensao = path.extname(file.originalname)
        cb(null, `${file.fieldname}-${uniqueSuffix}${extensao}`)
    }
})

export const upload = multer({storage})
