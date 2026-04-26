/** @format */

import { prisma } from '../config/db.js';
import { generateToken } from '../utils/generateToken.js';
import bcrypt from 'bcryptjs';

const register = async (req, res) => {
  const { name, email, password } = req.body;
  const userExists = await prisma.user.findUnique({ where: { email } });
  if (userExists) {
    return res.status(400).json({ message: 'User already exists' });
  }
  const salt = await bcrypt.genSalt(10);
  const hashedPassword = await bcrypt.hash(password, salt);
  const user = await prisma.user.create({
    data: { name, email, password: hashedPassword },
  });
  res
    .status(201)
    .json({ status: 'success', data: { id: user.id, name: user.name, email: user.email } });
};

const login = async (req, res) => {
  const { email, password } = req.body;
  const user = await prisma.user.findUnique({ where: { email } });
  if (!user) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  const isMatch = await bcrypt.compare(password, user.password);

  if (!isMatch) {
    return res.status(400).json({ message: 'Invalid credentials' });
  }
  const { token } = generateToken(user.id, res);
  res.status(201).json({
    status: 'success',
    data: { id: user.id, name: user.name, email: user.email },
    token,
  });
};

const logout = async (req, res) => {
  res.cookie('jwt', '', {
    httpOnly: true,
    expires: new Date(0),
  });
  res.status(200).json({ message: 'Logged out successfully' });
};

export { register, login, logout };
