import { NextRequest, NextResponse } from "next/server";

export async function GET(request) {
  const url = new URL(request.url);
  const params = new URLSearchParams(url.search);
  const id = params.get("id");
  console.log(id, "data get server")
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      'X-BLOBR-KEY': process.env.API_KEY_BUILDIFY
    },
  };

  try {
    // const id = "EO6B6T"
    const response = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/listing?id=${id}`, options);
    const data = await response.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching data:', error);
    return NextResponse.json({ error: 'Internal Server Error' });
  }
}
