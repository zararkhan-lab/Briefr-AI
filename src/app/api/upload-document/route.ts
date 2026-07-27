import { NextResponse } from 'next/server';
import fs from 'fs';
import path from 'path';
import os from 'os';
import { promisify } from 'util';
import { execFile } from 'child_process';

const execFileAsync = promisify(execFile);

export async function POST(req: Request) {
  try {
    const formData = await req.formData();

    const file = formData.get('file') as File;

    if (!file) {
      return NextResponse.json(
        {
          success: false,
          error: 'No file uploaded'
        },
        { status: 400 }
      );
    }

    const bytes = await file.arrayBuffer();

    const tempPath = path.join(
      os.tmpdir(),
      file.name
    );

    fs.writeFileSync(
      tempPath,
      Buffer.from(bytes)
    );
    const uploadsDir = path.join(
  process.cwd(),
  'uploads'
);

if (!fs.existsSync(uploadsDir)) {
  fs.mkdirSync(uploadsDir);
}

const permanentPath = path.join(
  uploadsDir,
  file.name
);

fs.writeFileSync(
  permanentPath,
  Buffer.from(bytes)
);

    const pythonScript = path.join(
      process.cwd(),
      'python',
      'tool.py'
    );

    console.log('FILE RECEIVED:', file.name);
console.log('TEMP PATH:', tempPath);
console.log('PYTHON SCRIPT:', pythonScript);

const { stdout, stderr } =
  await execFileAsync(
    'python',
    [
      pythonScript,
      tempPath
    ]
  );

console.log('STDOUT:', stdout);
console.log('STDERR:', stderr);

    fs.unlinkSync(tempPath);

    return NextResponse.json({
      success: true,
      text: stdout
    });

  } catch (error) {
    console.error(error);

    return NextResponse.json(
      {
        success: false,
        error: String(error)
      },
      {
        status: 500
      }
    );
  }
}