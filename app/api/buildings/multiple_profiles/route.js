import { NextResponse } from "next/server";

export async function GET(req) {
  const url = new URL(req.url);
  const params = new URLSearchParams(url.search);
  const id = params.get("id");

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      'X-BLOBR-KEY': process.env.API_KEY_BUILDIFY
    },
  };

  try {
    console.log(id, "id searched")

    const profiles_of_listing = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/profiles_of_listing?id=${id}`, options);
    const data_profiles_of_listing = await profiles_of_listing.json();
    const path_profiles = Object.values(data_profiles_of_listing)
      .filter((arr) => Array.isArray(arr) && arr.length > 0)
      .join(",");

    const multiple_profiles = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/multiple_profiles?paths=${path_profiles}`, options);
    const data = await multiple_profiles.json();

    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching data:', error);
    return NextResponse.json({ error: 'Internal Server Error' });
  }
}