import { NextResponse } from 'next/server';
import htmlToDocx from 'html-to-docx';

export async function POST(request) {
  try {
    const { htmlContent } = await request.json();

    if (!htmlContent) {
      return NextResponse.json({ error: 'HTML content is required' }, { status: 400 });
    }

    const docxBuffer = await htmlToDocx(htmlContent, {
      header: true,
      footer: true,
      orientation: 'portrait',
      margins: { top: 720, bottom: 720, left: 720, right: 720 }, // customize as needed
    });

    return new NextResponse(docxBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': 'attachment; filename="resume.docx"',
      },
    });
  } catch (error) {
    console.error('Error converting HTML to DOCX:', error);
    return NextResponse.json({ error: 'Internal server error' }, { status: 500 });
  }
}