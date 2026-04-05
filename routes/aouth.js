const express = require("express");
const router = express.Router();

/**
 * @swagger
 * /routh/user:
 *   post:
 *     summary: Register a new user
 *     description: Register a new user with name, email, and password.
 *     requestBody:
 *       required: true
 *       content:
 *         application/json:
 *           schema:
 *             type: object
 *             properties:
 *               name:
 *                 type: string
 *               email:
 *                 type: string
 *               password:
 *                 type: string
 *     responses:
 *       201:
 *         description: User registered successfully
 */

router.post("/user", (req, res) => {
  const { name, email, password } = req.body;
  res.send("registered successfully");
});

module.exports = router;