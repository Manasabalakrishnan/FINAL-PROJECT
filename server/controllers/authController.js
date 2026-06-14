const Recruiter = require(
  "../models/Recruiter"
);

const jwt = require("jsonwebtoken");

const generateToken = id => {
  return jwt.sign(
    { id },
    process.env.JWT_SECRET,
    {
      expiresIn: "7d"
    }
  );
};

exports.registerRecruiter =
  async (req, res) => {
    try {
      const {
        name,
        email,
        password,
        company
      } = req.body;

      const recruiter =
        await Recruiter.create({
          name,
          email,
          password,
          company
        });

      res.status(201).json({
        recruiter,
        token: generateToken(
          recruiter._id
        )
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };

exports.loginRecruiter =
  async (req, res) => {
    try {
      const {
        email,
        password
      } = req.body;

      const recruiter =
        await Recruiter.findOne({
          email
        });

      if (
        recruiter &&
        recruiter.password === password
      ) {
        return res.json({
          recruiter,
          token: generateToken(
            recruiter._id
          )
        });
      }

      res.status(401).json({
        message:
          "Invalid credentials"
      });
    } catch (error) {
      res.status(500).json({
        message: error.message
      });
    }
  };