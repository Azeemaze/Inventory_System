const UserModel = require('../models/user.model');

exports.registerUser = async (req, res) => {

  try {

    const { username, password, designation } = req.body;

    if (!username || !password || !designation) {
      return res.status(400).json({
        message: 'Username, password, and designation are required.'
      });
    }

    const user = await UserModel.registerUser(username, password, designation);

    res.status(201).json({
      message: 'User created successfully.',
      user: {
        id: user.id,
        username: user.username,
        designation: user.designation
      }
    });

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: 'Server Error'
    });
  }
};

exports.getUsers = async (req, res) => {

  try {

    const users = await UserModel.getUsers();

    res.json(users);

  } catch (err) {

    console.error(err);

    res.status(500).json({
      message: 'Server Error'
    });
  }
};
