const multer = require("multer");
const path = require("path");

// Multer Storage Configuration
const storage = multer.diskStorage({
  destination: (req, file, cb) => {
    cb(null, "./uploads"); // Save files to the 'uploads' directory
  },
  filename: (req, file, cb) => {
    cb(null, `${Date.now()}-${file.originalname}`); // Rename the file
  },
});

// Multer Initialization with File Filter
const upload = multer({
  storage,
  //   fileFilter: (req, file, cb) => {
  //     // Accept only Excel files
  //     const fileTypes = /xlsx|xls|csv/;
  //     const extName = fileTypes.test(path.extname(file.originalname).toLowerCase());
  //     if (extName) {
  //       cb(null, true);
  //     } else {
  //       cb(new Error('Only Excel files are allowed'));
  //     }
  //   },
});

module.exports = upload;
