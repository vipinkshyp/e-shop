import { NextResponse } from 'next/server';
import { addProduct } from '@/lib/data';

export async function POST(request) {
  try {
    const formData = await request.formData();
    
    const productData = {
      name: formData.get('name'),
      description: formData.get('description'),
      price: formData.get('price'),
      category: formData.get('category'),
      image: formData.get('image') ? '/next.svg' : '/next.svg'
    };

    if (!productData.name || !productData.price || !productData.category) {
      return NextResponse.json(
        { error: 'Name, price, and category are required' },
        { status: 400 }
      );
    }

    const newProduct = addProduct(productData);
    
    return NextResponse.json({
      success: true,
      message: 'Product added successfully!',
      product: newProduct
    });
  } catch (error) {
    return NextResponse.json(
      { error: 'Failed to add product' },
      { status: 500 }
    );
  }
}