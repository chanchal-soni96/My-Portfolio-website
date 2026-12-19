
export const generateToken = (user, message, statusCode, res) => {
  const token = user.generateJsonWebToken();

  const cookieOptions = {
    expires: new Date(
      Date.now() +
        Number(process.env.COOKIE_EXPIRES) * 24 * 60 * 60 * 1000
    ),
    httpOnly: true,
    secure: true,
    sameSite: "none",
    path: "/",
  };

  res
    .status(statusCode)
    .cookie("token", token, cookieOptions)
    .json({
      success: true,
      message,
      user,
    });
};