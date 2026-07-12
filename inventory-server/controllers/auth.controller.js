const jwt = require('jsonwebtoken');
const AuthModel = require('../models/auth.model');

exports.login = async (req, res) => {

  try {

    const { username, password } = req.body;

    const user = await AuthModel.getUserByUsername(username);

    if (!user) {
      return res.status(401).json({
        message: 'Invalid username'
      });
    }

    const validPassword =
      password === user.user_password;

    if (!validPassword) {
      return res.status(401).json({
        message: 'Invalid password'
      });
    }

    const token = jwt.sign(
      {
        id: user.id,
        username: user.username
      },
      process.env.JWT_SECRET,
      {
        expiresIn: '1d'
      }
    );

    res.json({
      token,
      username: user.username,
      designation: user.designation
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: 'Server Error'
    });
  }
};