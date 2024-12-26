import { NextRequest, NextResponse } from 'next/server';
import axios from 'axios';

const clientId = process.env.NEXT_PUBLIC_LINKEDIN_CLIENT_ID as string;
const redirectUri = process.env.NEXT_PUBLIC_LINKEDIN_REDIRECT_URI as string;
const clientSecret = process.env.LINKEDIN_CLIENT_SECRET as string;

export async function POST(request: NextRequest) {
  try {
    const { code } = await request.json();

    console.log("Code: ", code)

    if (!code) {
      return NextResponse.json(
        { error: 'Authorization code is required' },
        { status: 400 }
      );
    }

    // Exchange authorization code for access token
    const tokenResponse = await axios.post(
      'https://www.linkedin.com/oauth/v2/accessToken',
      new URLSearchParams({
        grant_type: 'authorization_code',
        code,
        redirect_uri: redirectUri,
        client_id: clientId,
        client_secret: clientSecret,
      }),
      {
        headers: {
          'Content-Type': 'application/x-www-form-urlencoded',
        },
      }
    );

    const accessToken = tokenResponse.data.access_token;

    console.log("accessToken: ", accessToken)

    // Retrieve user profile data
    const profileResponse = await axios.get('https://api.linkedin.com/v2/userinfo', {
      headers: { Authorization: `Bearer ${accessToken}` },
    });

    console.log("profile response: ", profileResponse)



    const linkedInUser = {
      id: profileResponse.data.sub,
      firstName: profileResponse.data.given_name,
      lastName: profileResponse.data.family_name,
      profilePicture: profileResponse.data.picture,
      email: profileResponse.data.email,
      accessToken
    };


    console.log("linkedInUser: ", linkedInUser)

    return NextResponse.json({ user: linkedInUser });
  } catch (error: any) {
    console.error('Error during LinkedIn OAuth:', error.response?.data || error.message);
    return NextResponse.json(
      { error: 'Internal server error' },
      { status: 500 }
    );
  }
}
