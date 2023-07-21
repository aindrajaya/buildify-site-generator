import { NextResponse } from "next/server";
import {parse} from "url";

export async function GET(req, res){
  const {query} = parse(req.url, true);
  const querySearch = (query.paramsQuery && query.paramsQuery !== "") ? 
    `search=${query.paramsQuery}` : "";
  
  const retrieveAttributes = [
    "objectID",
    "name",
    "geographicAddress",
    "region",
    "state",
    "state",
    "coverPhoto",
    "type",
    "sellingStatus",
    "cityOrDistrict",
    "neighbourhood",
  ].join(",");

  const options = {
    method: "GET",
    headers: {
      accept: "application/json",
      "X-BLOBR-KEY": process.env.API_KEY_BUILDIFY
    },
  };

  try {
    const url = `https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/search_listings`
    const urlStr = `${url}?${querySearch}&retrieveAttributes=${retrieveAttributes}`
    console.log(urlStr);
    const response = await fetch(urlStr, options);
    const data = await response.json();
    return NextResponse.json(data)
  } catch (error) {
    return NextResponse.json({
      error: "Internal server error when get Suggestion"
    })
  }
}