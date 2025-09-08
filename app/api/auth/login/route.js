import { NextResponse } from 'next/server';
import { comparePassword, generateToken } from '@/lib/auth';
import { users } from '@/lib/data';
import connectDB from '@/mongoDB/db';
import User from '@/model/User';

export async function POST(request) {
  connectDB()
  try {
    const { email, password } = await request.json();

    if (!email || !password) {
      return NextResponse.json({ error: 'Email and password required' }, { status: 400 });
    }

    const user = await User.findOne({email:email});
    if (!user) {
      return NextResponse.json({ error: 'User does not exists' }, { status: 401 });
    }

    const isValidPassword = await comparePassword(password, user.password);
    if (!isValidPassword) {
      return NextResponse.json({ error: 'Invalid Password' }, { status: 401 });
    }

    const token = generateToken(user._id);
    return NextResponse.json({ token, user: { id: user._id, email: user.email } });
  } catch (error) {
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}