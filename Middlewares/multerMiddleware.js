const multer = require("multer");

const storage = multer.diskStorage({
    destination: (req, file, cb) => {
        cb(null, "Uploads");
    },
    filename: (req, file, cb) => {
        const newFileName = Date.now() + '-' + Math.floor(Math.random() * 1E9);
        const ext = file.originalname.split('.').pop();
        cb(null, file.fieldname + '-' + newFileName + '.' + ext);
    }
});

const filter = (req, file, cb) => {
    if (file.mimetype.startsWith("image")) {
        cb(null, true);
    } else {
        const error = new Error("NOT supported filetype");
        error.statusCode = 400; // Bad Request
        cb(error, false);
    }
};


const upload = multer({ storage: storage, fileFilter: filter });


module.exports = upload;