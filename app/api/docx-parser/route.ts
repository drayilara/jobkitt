import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { fileTypeFromBuffer } from 'file-type';
import mammoth from 'mammoth';

export const config = {
  api: {
    bodyParser: false,
  },
};

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const fileType = await fileTypeFromBuffer(buffer);
    if (fileType?.ext !== 'docx') {
      return NextResponse.json({ error: 'Invalid file type' }, { status: 400 });
    }

    const tempFilePath = path.join('/tmp', `${Date.now()}-${file.name}`);
    await fs.writeFile(tempFilePath, buffer);

    const { value: extractedText } = await mammoth.extractRawText({ path: tempFilePath });

    await fs.unlink(tempFilePath);

    return NextResponse.json({ text: extractedText });
  } catch (error) {
    console.error('Error processing the file:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}
