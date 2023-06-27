import { NextResponse } from "next/server";

export async function GET(req, res) {
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      'X-BLOBR-KEY': process.env.API_KEY_BUILDIFY
    },
  };

  try {
    const query = "do"
    const response = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/search_listings?search=${query}&perPage=10&referrences=builders`, options)
    // const response = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/search_listings?page=1&perPage=5`, options);
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching listing data:', error);
    return NextResponse.json({ error: 'Internal Server Error' });
  }
}

export async function POSTANDGET(req, res) {
  const options = {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      'X-BLOBR-KEY': process.env.API_KEY_BUILDIFY
    },
    body: JSON.stringify({
      // Add your POST parameters here
      param1: 'value1',
      param2: 'value2',
    }),
  };

  try {
    const response = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/search_listings?page=1&perPage=5`, options);
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching listing data:', error);
    return NextResponse.json({ error: 'Internal Server Error' });
  }
}
