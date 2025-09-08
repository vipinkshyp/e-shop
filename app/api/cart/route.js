import { NextResponse } from 'next/server';
import { verifyToken } from '@/lib/auth';
import { cartItems, products } from '@/lib/data';

export async function GET(request) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  const userCartItems = cartItems
    .filter(item => item.userId === decoded.userId)
    .map(item => ({
      ...item,
      product: products.find(p => p.id === item.productId)
    }));

  return NextResponse.json(userCartItems);
}

export async function POST(request) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  const { productId, quantity = 1 } = await request.json();
  
  const existingItem = cartItems.find(
    item => item.userId === decoded.userId && item.productId === productId
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    cartItems.push({
      id: Date.now().toString(),
      userId: decoded.userId,
      productId,
      quantity,
      product: products.find(p => p.id === productId)
    });
  }

  return NextResponse.json({ success: true });
}

export async function DELETE(request) {
  const token = request.headers.get('authorization')?.replace('Bearer ', '');
  if (!token) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const decoded = verifyToken(token);
  if (!decoded) {
    return NextResponse.json({ error: 'Invalid token' }, { status: 401 });
  }

  const { searchParams } = new URL(request.url);
  const productId = searchParams.get('productId');

  const itemIndex = cartItems.findIndex(
    item => item.userId === decoded.userId && item.productId === productId
  );

  if (itemIndex > -1) {
    cartItems.splice(itemIndex, 1);
  }

  return NextResponse.json({ success: true });
}