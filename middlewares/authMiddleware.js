import JWT from "jsonwebtoken";

export default async (req, res, next) => {
  try {
    // get token
    const token = req.headers["authorization"].split(" ")[1];
    JWT.verify(token, process.env.JWT_SECRET, (err, decode) => {
      if (err) {
        return res.status(401).send({
          sucess: false,
          message: "Un-Authroized User",
        });
      } else {
        req.user = decode;
        next();
      }
    });
  } catch (error) {
    res.status(401).send({
      success: false,
      message: "Please provide Auth token",
      error,
    });
  }
};
