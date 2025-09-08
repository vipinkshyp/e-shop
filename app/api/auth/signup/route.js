import { NextResponse } from 'next/server';
import { hashPassword, generateToken } from '@/lib/auth';
import { users } from '@/lib/data';
import ConnectDB from '@/mongoDB/db';
import User from '@/model/User';

export async function POST(request) {
  ConnectDB()
  try {
    const { username, email, password } = await request.json();
     let userdata = await User.findOne({ email: email });
    // check user already exists
    if (userdata) {
      return NextResponse.json({
        error: "User already exists with this email",
      }, { status: 409 });
    }
    if (!username ||!email || !password) {
      return NextResponse.json({ error: 'Usename ,Email and password required' }, { status: 400 });
    }

    const hashedPassword = await hashPassword(password);
        userdata =  await User.create({
        username,
        email,
        password: hashedPassword
    })
    const token = generateToken(userdata._id);
    console.log(token)
    return NextResponse.json({success:true, message:"User created successfully", token, userdata},{status:200});
  } catch (error) {
    return NextResponse.json({seccess:false , message:"User not Create" }, { status: 500 });
  }
}