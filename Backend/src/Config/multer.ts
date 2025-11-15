import multer from "multer";
import path from "path";

console.log("its cmming intothe jmujlter jpage");

const storage = multer.diskStorage({    
    destination: function (req, file, cb) {
        cb(null, 'uploads/');
    },
    filename: function (req, file, cb) {
        console.log("The file at multer",file);
        cb(null, Date.now() + '-' + file.originalname);
    },
});

export const upload=multer({storage:storage});
//upload.single("profileImg");
