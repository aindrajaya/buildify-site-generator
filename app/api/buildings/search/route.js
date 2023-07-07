import { NextResponse } from "next/server";
import {parse} from "url"

export async function GET(req, res) {
  const { query } = parse(req.url, true);
  const querySearch = query.paramsQuery || null;
  const insideBoundingBox = query.insideBoundingBox || "";

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      'X-BLOBR-KEY': process.env.API_KEY_BUILDIFY
    },
  };

  try {
    let data, response;
    const url = `https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/search_listings`
    console.log(querySearch, "data from server");
    if(insideBoundingBox == ""){
      response = await fetch(`${url}?search=${querySearch}&perPage=100`, options)
      data = await response.json();
    } else {
      response = await fetch(`${url}?search=${querySearch}&insideBoundingBox=${insideBoundingBox}`, options)
      data = await response.json();
    }
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching listing data from route:', error);
    return NextResponse.json({ error: "Internal Server Error" });
  }
}
