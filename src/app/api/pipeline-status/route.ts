import { NextResponse } from 'next/server';
import path from 'path';
import fs from 'fs';

export async function GET() {
  try {
    const statusFile = path.join(process.cwd(), 'python', 'output', 'status.json');

    if (!fs.existsSync(statusFile)) {
      return NextResponse.json({ status: 'idle' });
    }

    const raw = fs.readFileSync(statusFile, 'utf-8');
    const data = JSON.parse(raw);
    return NextResponse.json(data);

  } catch {
    return NextResponse.json({ status: 'idle' });
  }
}