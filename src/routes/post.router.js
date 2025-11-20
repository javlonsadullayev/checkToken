const { Router } = require("express");
const postController = require("../controllers/post.controller");
const checkToken = require("../lib/jwt");

const postRouter = Router();

postRouter.get("/", checkToken, postController.GET_ALL_POSTS);
postRouter.post("/create", checkToken, postController.CREATE_POST);
postRouter.route("/:id")
    .get(checkToken, postController.GET_ONE_POST)
    .put(checkToken, postController.UPDATE_POST)
    .delete(checkToken, postController.DELETE_POST);

module.exports = postRouter;