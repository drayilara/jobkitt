import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

const clientId = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID as string;
const redirectUri = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URI as string;
const clientSecret = process.env.LINKEDIN_CLIENT_SECRET as string;

export async function POST(request: NextRequest) {
  try {
    // Parse the request body to extract the access token
    const { accessToken } = await request.json();
    console.log("acess token: ", accessToken);


    // Ensure the access token is provided
    if (!accessToken) {
      return NextResponse.json(
        { error: 'Access token is required' },
        { status: 400 }
      );
    }

    // Revoke the LinkedIn access token
    const revokeResponse = await axios.post(
      `https://www.linkedin.com/oauth/v2/revoke`,
      new URLSearchParams({
        redirect_uri: redirectUri,
        client_id: clientId,
        client_secret: clientSecret,
        token: accessToken
      }),
      {
        headers: {
          Authorization: `Bearer ${accessToken}`,
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );

    return NextResponse.json({
      message: 'done',
      revokeResponse: revokeResponse.data,
    });
  } catch (error: any) {
    console.error('Error during LinkedIn sign-out:', error.response?.data || error.message);

    return NextResponse.json(
      { error: 'Failed to log out from LinkedIn' },
      { status: 500 }
    );
  }
}
