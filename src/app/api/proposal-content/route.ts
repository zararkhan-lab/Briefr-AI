import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';

export async function GET() {
  try {
    // Try markdown first, then fall back to any text output
    const mdPath = path.join(process.cwd(), 'python', 'output', 'final_proposal.md');
    const txtPath = path.join(process.cwd(), 'python', 'output', 'final_proposal.txt');
    const docxPath = path.join(process.cwd(), 'python', 'output', 'final_proposal.docx');

    let content = '';
    let format = 'text';

    if (fs.existsSync(mdPath)) {
      content = fs.readFileSync(mdPath, 'utf-8');
      format = 'markdown';
    } else if (fs.existsSync(txtPath)) {
      content = fs.readFileSync(txtPath, 'utf-8');
      format = 'text';
    } else if (fs.existsSync(docxPath)) {
      // docx exists but no text version — return a placeholder
      content = '# Proposal Ready\n\nYour proposal document has been generated. Download the file to view the full formatted version.';
      format = 'markdown';
    } else {
      return NextResponse.json({ error: 'No proposal found' }, { status: 404 });
    }

    return NextResponse.json({ content, format });
  } catch (error: unknown) {
    const message = error instanceof Error ? error.message : 'Unknown error';
    return NextResponse.json({ error: message }, { status: 500 });
  }
}
