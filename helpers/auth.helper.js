import bcrypt from "bcryptjs";

export const hashPassword = async (password) => {
  try {
    let hashedPassword = await bcrypt.hash(password, 12);
    return hashedPassword;
  } catch (error) {
    console.log(error.message);
  }
};
// for login compaire
export const comparePassword = async (password, hashedPassword) => {
  return await bcrypt.compare(password, hashedPassword);
};
