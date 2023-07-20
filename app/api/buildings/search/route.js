import { NextResponse } from "next/server";
import {parse} from "url"

export async function GET(req, res) {
  const { query } = parse(req.url, true);
  // const querySearch = query.paramsQuery || null;
  // const insideBoundingBox = query.insideBoundingBox || "";
  const querySearch = (query.paramsQuery && query.paramsQuery !== "") ? `search=${query.paramsQuery}`: "";
  const insideBoundingBox = (query.insideBoundingBox && query.insideBoundingBox !== "") 
    ? `insideBoundingBox=${query.insideBoundingBox}` 
    : "";

  const page = parseInt(query.page || 0); // Add this
  const perPage = parseInt(query.perPage || 20); // And this
  
  const retrieveAttributes = [
    'objectID',
    'coverPhoto',
    'coverPhoto.url',
    'name',
    'geographicAddress',
    'startPrice',
    '_geoloc',
    '_geoloc.lat',
    '_geoloc.lng',
    'region',
    'state',
    'sellingStatus',
  ].join(",");

  const minBeds = parseInt(query.minBeds || 0);
  const minBaths = parseInt(query.minBaths || 0);
  const startPrice = parseInt(query.startPrice || 0);
  const endPrice = parseInt(query.endPrice || 0);
  const moveInDate = parseInt(query.moveInDate || 0);
  const sellingStatus = query.sellingStatus || "-";
  let filterQuery = ``;
  if(minBeds == 4){
    filterQuery = filterQuery + ` minBeds >= ${minBeds} `;
  } else {
    filterQuery = filterQuery + (minBeds != 0 ? ` minBeds = ${minBeds} ` : "");
  }
  if(minBaths == 4){
    filterQuery = filterQuery + ` AND minBaths >= ${minBaths} `;
  } else {
    filterQuery = filterQuery + (minBaths != 0 ? ` AND minBaths = ${minBaths} `:"");
  }

  filterQuery = filterQuery + (startPrice != 0 ? `AND startPrice > ${startPrice}`: "");
  filterQuery = filterQuery + (endPrice != 0 ? ` AND endPrice < ${endPrice} `: "");
  filterQuery = filterQuery + (sellingStatus != "-" ?` AND sellingStatus:"${sellingStatus}"`: "");
  filterQuery = filterQuery + (moveInDate != 0 ? ` AND firstOccupancyDate:${moveInDate} `: "");
  filterQuery = filterQuery.trim();
  if(filterQuery.slice(0,4).toLowerCase() === "and "){
    filterQuery = filterQuery.slice(4)
  }
  console.log(filterQuery, "from api buildings search by filter")
  const options = { 
    method: 'GET',
    headers: {
      accept: 'application/json',
      'X-BLOBR-KEY': process.env.API_KEY_BUILDIFY
    },
  };

  try {
    const url = `https://api.getbuildify.com/${process.env.PRODUCT_ID_BUILDIFY}/search_listings`
    let urlStr = "";
    // console.log(querySearch, "data from server");
    if(insideBoundingBox == ""){
      urlStr =`${url}?${querySearch}&page=${page}&retrieveAttributes=${retrieveAttributes}&filterQuery=${filterQuery}&perPage=20`
    } else {
      urlStr = `${url}?${querySearch}&page=${page}&${insideBoundingBox}&retrieveAttributes=${retrieveAttributes}&filterQuery=${filterQuery}`
    }
    console.log(urlStr)
    const response = await fetch(urlStr, options);
    const data = await response.json();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Error fetching listing data from route:', error);
    return NextResponse.json({ error: "Internal Server Error" });
  }
}
