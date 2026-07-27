import { NextRequest, NextResponse } from 'next/server';
import path from 'path';
import { spawn } from 'child_process';
import fs from 'fs';

export async function POST(req: NextRequest) {
  try {
    const uploadsFolder = path.join(process.cwd(), 'uploads');
    const statusFile = path.join(process.cwd(), 'python', 'output', 'status.json');
    const pythonFolder = path.join(process.cwd(), 'python');

    // reset status
    fs.writeFileSync(statusFile, JSON.stringify({ status: 'running', error: null }));

    // spawn python main.py directly — completely non-blocking
    const child = spawn('python', ['main.py', '--folder', uploadsFolder], {
      cwd: pythonFolder,
      detached: true,
      stdio: 'ignore'
    });

    child.unref(); // detach from parent process completely

    child.on('close', (code) => {
      if (code === 0) {
        fs.writeFileSync(statusFile, JSON.stringify({ status: 'complete', error: null }));
      } else {
        fs.writeFileSync(statusFile, JSON.stringify({ status: 'failed', error: `Process exited with code ${code}` }));
      }
    });

    // return immediately
    return NextResponse.json({ success: true, message: 'Pipeline started' });

  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}