import ImageKit, { toFile } from "@imagekit/nodejs";
import dotenv from 'dotenv';
dotenv.config();
const storageInstance = new ImageKit({
    privateKey: process.env.IMAGEKIT_PRIVATE_KEY
});

export const sendFiles = async (file, fileName) => {
    const response = await storageInstance.files.upload({
        file: await toFile(file, fileName),
        fileName: fileName,
        folder: "/cohort-3"
    });

    return response;
};
