import { NextResponse } from "next/server";
import {parse} from "url"

export async function GET(req, res) {
  const { query } = parse(req.url, true);
  const sellingStatus = query.a || "Selling Now";
  const minBeds = query.b || 0;
  const minBaths = query.c || 0;
  const startPrice = query.d || 0;
  const endPrice = query.e || 2000000;

  /**
   * if(filters) res = await fetch(`https://buildify-site-generator.vercel.app/api/buildings/filters?
   * a=${filters.sellingStatus}&
   * b=${filters.minBeds}&
   * c=${filters.mindBaths}&
   * d=${filters.startPrice}&
   * e=${filters.endPrice}`);
   * minBeds:searchParams.get("minBeds") || 0, 
    minBaths:searchParams.get("minBaths" || 0),
    startPrice:searchParams.get("minPrice") || 0,
    endPrice:searchParams.get("maxPrice") || 2000000,
    sellingStatus:searchParams.get("sellingStatus") || "Selling Now"
   */

  const options = {
    method: 'GET',
    headers: {
      accept: 'application/json',
      'X-BLOBR-KEY': process.env.API_KEY_BUILDIFY
    },
  };

  try {
    // console.log(querySearch, "data from server");
    const response = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/search_listings?perPage=100&filterQuery=minBeds%3A${minBeds}%20AND%20minBaths%3A${minBaths}%20AND%20startPrice%3E${startPrice}%20AND%20endPrice%3C${endPrice}%20AND%20sellingStatus%3A%22${sellingStatus}%22&retrieveAttributes=name%2CobjectID%2CstartPrice%2CendPrice%2Cstate%2Cregion%2CstartPrice%2CgeographcAddress%2CcoverPhoto%2C_geoloc%2CminBeds%2CminBaths%2CsellingStatus%2C`, options)
    // const response = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/search_listings?search=${querySearch}`, options)
    // const response = await fetch(`https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/search_listings?page=1&perPage=5`, options);
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching listing data:', error);
    return NextResponse.json({ error: "Internal Server Error" });
  }
}
