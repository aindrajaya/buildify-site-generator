import { NextResponse } from "next/server";
import {rawData} from "../../../../rawData"

export async function GET(req) {
  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      'X-BLOBR-KEY': process.env.API_KEY_BUILDIFY
    },
  };

  try {
    // const response = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/trending_listings`, options);
    const response = rawData.results;
    // const data = await response.json();
    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching data:', error);
    return NextResponse.json({ error: 'Internal Server Error' });
  }
}
