import { NextResponse } from "next/server";
import {parse} from "url"

export async function GET(req, res) {
  const { query } = parse(req.url, true);
  const querySearch = query.paramsQuery || null;

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      'X-BLOBR-KEY': process.env.API_KEY_BUILDIFY
    },
  };

  try {
    console.log(querySearch, "data from server");
    const response = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/search_listings?search=${querySearch}`, options)
    // const response = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/search_listings?page=1&perPage=5`, options);
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching listing data:', error);
    return NextResponse.json({ error: "Internal Server Error" });
  }
}
