// pages/api/buildings.js
import { rawData } from "../../../rawData"; // Assuming rawData.js is in the same directory
import { NextResponse } from "next/server";

export async function GET(req) {
  // Extract the list of buildings from rawData
  const buildings = rawData.results;

  // You can add additional logic here to filter or sort the buildings
  // based on query parameters or other criteria
  const data = buildings;
  return NextResponse.json(data);
}