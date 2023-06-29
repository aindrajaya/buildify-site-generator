import { NextResponse } from "next/server";

const DATA_SOURCE_URL = "https://api.jsonserve.com/8Z3UQf"

export async function GET(){
  const res = await fetch(DATA_SOURCE_URL);
  const places = await res.json();
  return NextResponse.json(places)
}