import { NextResponse } from 'next/server';
import { promises as fs } from 'fs';
import path from 'path';
import { fileTypeFromBuffer } from 'file-type';
import mammoth from 'mammoth';
import { storage } from "@/app/api/admin-services";

export async function POST(request) {
  try {
    const formData = await request.formData();
    const file = formData.get('file');
console.log(file)
    if (!file) {
      console.log("no file")
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const buffer = Buffer.from(arrayBuffer);

    const fileType = await fileTypeFromBuffer(buffer);
    console.log(fileType)
    if (fileType?.ext !== 'docx') {
      console.log("invalid file type")
      return NextResponse.json({ error: 'Invalid file type' }, { status: 400 });
    }

    // Define the temporary file path in Firebase Storage
    const tmpFilePath = `tmp/${Date.now()}-${file.name}`;
    const bucket = storage.bucket("jobkitt-f2af4.appspot.com");
    const fileRef = bucket.file(tmpFilePath);

    // Upload the file buffer to Firebase Storage
    await fileRef.save(buffer, {
      contentType: fileType.mime,
    });

    // Download the file from Firebase Storage for processing
    const [fileContent] = await fileRef.download();

    // Extract raw text from the DOCX file
    const { value: extractedText } = await mammoth.extractRawText({ buffer: fileContent });

    // Clean up by deleting the temporary file from Firebase Storage
    await fileRef.delete();

    return NextResponse.json({ text: extractedText });
  } catch (error) {
    console.error('Error processing the file:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}



/* Previous code - not reliable in all enviroments */

/* export async function POST(request) {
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
 */