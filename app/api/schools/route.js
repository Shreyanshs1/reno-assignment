import { NextResponse } from 'next/server';
import { pool } from '@/lib/db';
import path from 'path';
import { writeFile } from 'fs/promises';

// POST handler to add a new school
export async function POST(req) {
  console.log('POST /api/schools route hit');
  let connection;

  try {
    // 1. Parse the FormData from the request
    const data = await req.formData();
    const imageFile = data.get('image');

    // 2. Validate that the file is an image
    if (!imageFile || !(imageFile instanceof File)) {
      return NextResponse.json({ message: 'Image file is required' }, { status: 400 });
    }

    // 3. Handle the file upload
    const bytes = await imageFile.arrayBuffer();
    const buffer = Buffer.from(bytes);

    // Create a unique filename
    const fileExtension = path.extname(imageFile.name);
    const fileName = `${imageFile.name.split('.')[0]}_${Date.now()}${fileExtension}`;
    
    // Define the path to save the file in the `public` directory
    const uploadDir = path.join(process.cwd(), 'public/schoolImages');
    const filePath = path.join(uploadDir, fileName);
    
    // Ensure the directory exists (Next.js might not create it automatically)
    const fs = require('fs');
    if (!fs.existsSync(uploadDir)){
        fs.mkdirSync(uploadDir, { recursive: true });
    }

    // Write the file to the filesystem
    await writeFile(filePath, buffer);
    console.log(`File uploaded to: ${filePath}`);

    // The image URL to store in the database (relative path)
    const imageUrl = `/schoolImages/${fileName}`;

    // 4. Get other form fields
    const name = data.get('name');
    const address = data.get('address');
    const city = data.get('city');
    const state = data.get('state');
    const contact = data.get('contact');
    const email_id = data.get('email_id');
    
    // 5. Insert data into the database
    console.log('Attempting to get database connection...');
    connection = await pool.getConnection();
    console.log('Database connection successful.');
    
    const query = `
      INSERT INTO schools (name, address, city, state, contact, email_id, image) 
      VALUES (?, ?, ?, ?, ?, ?, ?)
    `;
    
    await connection.execute(query, [name, address, city, state, contact, email_id, imageUrl]);
    console.log('Query executed successfully.');

    return NextResponse.json({ message: 'School added successfully' }, { status: 201 });

  } catch (error) {
    console.error('--- API ERROR ---');
    console.error('Failed to add school:', error);
    console.error('--- END API ERROR ---');
    return NextResponse.json({ message: 'Failed to add school', error: error.message }, { status: 500 });
  } finally {
    if (connection) {
      connection.release(); // Ensure connection is always released
      console.log('Database connection released.');
    }
  }
}

// GET handler (no changes needed)
export async function GET() {
  try {
    const connection = await pool.getConnection();
    const [rows] = await connection.query('SELECT * FROM schools ORDER BY id DESC');
    connection.release();
    return NextResponse.json(rows);
  } catch (error) {
    console.error('Failed to fetch schools:', error);
    return NextResponse.json({ message: 'Failed to fetch schools', error: error.message }, { status: 500 });
  }
}