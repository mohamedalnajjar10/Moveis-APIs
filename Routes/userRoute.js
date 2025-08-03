const express = require("express");
const AuthController = require("../Controllers/authController");

const {
  createUser,
  updateUser,
  getOne,
  getAll,
  deleteUser,
  changeUserPassword,
  getMyData,
  changeMyPassword,
  updateMyData,
} = require("../Controllers/userController");
const {
  createUserValidator,
  changeMyPasswordValidator,
  updateMeValidator,
} = require("../utils/Validators/userValidator");

const router = express.Router();

router.route("/").post(createUserValidator, createUser).get(getAll);
router.get("/getMe", AuthController.protect, getMyData);
router.put(
  "/changeMyPass",
  AuthController.protect,
  changeMyPasswordValidator,
  changeMyPassword
);
router.put(
  "/updateMe",
  AuthController.protect,
  updateMeValidator,
  updateMyData
);

router.route("/:id").get(getOne).put(updateUser).delete(deleteUser);
router.put("/changePassword/:id", changeUserPassword);

module.exports = router;
