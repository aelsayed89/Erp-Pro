import { NextRequest, NextResponse } from 'next/server';
import https from 'https';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const spName = request.headers.get('SP_Name');

    // Use native https module to bypass SSL certificate validation
    const postData = JSON.stringify(body);
    
    const options = {
      hostname: '10.1.245.5',
      port: 9135,
      path: '/api/General/GeneralAPI',
      method: 'POST',
      headers: {
        'SP_Name': spName || '',
        'Content-Type': 'application/json',
        'Content-Length': Buffer.byteLength(postData),
      },
      rejectUnauthorized: false, // Ignore SSL certificate errors
    };

    const responseData = await new Promise<string>((resolve, reject) => {
      const req = https.request(options, (res) => {
        let data = '';
        res.on('data', (chunk) => { data += chunk; });
        res.on('end', () => resolve(data));
      });
      
      req.on('error', (error) => reject(error));
      req.write(postData);
      req.end();
    });

    const data = JSON.parse(responseData);
    return NextResponse.json(data);
  } catch (error) {
    console.error('Proxy error:', error);
    return NextResponse.json(
      { Message: 'Proxy server error' },
      { status: 500 }
    );
  }
}

