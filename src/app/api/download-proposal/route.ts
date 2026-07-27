import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    const docPath = path.join(process.cwd(), 'python', 'output', 'final_proposal.docx');

    if (!fs.existsSync(docPath)) {
      return NextResponse.json({ error: 'No proposal found' }, { status: 404 });
    }

    const fileBuffer = fs.readFileSync(docPath);

    return new NextResponse(fileBuffer, {
      headers: {
        'Content-Type': 'application/vnd.openxmlformats-officedocument.wordprocessingml.document',
        'Content-Disposition': 'attachment; filename="proposal.docx"'
      }
    });

  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}