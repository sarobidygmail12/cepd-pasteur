"use strict";
var __awaiter = (this && this.__awaiter) || function (thisArg, _arguments, P, generator) {
    function adopt(value) { return value instanceof P ? value : new P(function (resolve) { resolve(value); }); }
    return new (P || (P = Promise))(function (resolve, reject) {
        function fulfilled(value) { try { step(generator.next(value)); } catch (e) { reject(e); } }
        function rejected(value) { try { step(generator["throw"](value)); } catch (e) { reject(e); } }
        function step(result) { result.done ? resolve(result.value) : adopt(result.value).then(fulfilled, rejected); }
        step((generator = generator.apply(thisArg, _arguments || [])).next());
    });
};
var __importDefault = (this && this.__importDefault) || function (mod) {
    return (mod && mod.__esModule) ? mod : { "default": mod };
};
Object.defineProperty(exports, "__esModule", { value: true });
const multer_1 = __importDefault(require("multer"));
const fs_1 = __importDefault(require("fs"));
const path_1 = __importDefault(require("path"));
const _Models_1 = require("../Models");
// Set up Multer for handling file uploads
const storage = multer_1.default.diskStorage({
    destination: function (req, file, cb) {
        return __awaiter(this, void 0, void 0, function* () {
            console.log("req--storage", req.query);
            const getOneAlbum = yield _Models_1.Album.findOne({ name: req.query.folder });
            let subDirectory;
            if (getOneAlbum) {
                subDirectory = getOneAlbum._id;
            }
            else {
                subDirectory = req.query.folder;
            }
            // Define the upload directory
            const parentDirectory = "./File/";
            const uploadDirectory = path_1.default.join(parentDirectory, `${subDirectory}/`);
            // Create the uploads directory if it doesn't exist
            if (!fs_1.default.existsSync(uploadDirectory)) {
                console.log("there");
                fs_1.default.mkdirSync(uploadDirectory, { recursive: true });
                // fs.mkdirSync(uploadDirectory);
            }
            console.log("there", fs_1.default.existsSync(uploadDirectory));
            cb(null, uploadDirectory);
        });
    },
    filename: function (req, file, cb) {
        cb(null, Date.now() + path_1.default.extname(file.originalname));
    },
});
exports.default = (0, multer_1.default)({ storage: storage });
//# sourceMappingURL=destinationFile.js.map