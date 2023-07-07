"use client"
import { useSearchParams } from "next/navigation"
import SearchPage from "../../search"

export default function Page() {
  // return <div>My Post: {params.slug}</div>
  const searchParams = useSearchParams()
  const searchQuery = searchParams.get("searchQuery")
  const filters = {
    minBeds:searchParams.get("minBeds") || 0, 
    minBaths:searchParams.get("minBaths" || 0),
    startPrice:searchParams.get("minPrice") || 0,
    endPrice:searchParams.get("maxPrice") || 2000000,
    sellingStatus:searchParams.get("sellingStatus") || "Selling Now"
  }
  // const { searchQuery } = router.query;

  console.log(searchQuery, "data from user query");

  return(
    <SearchPage query={searchQuery} filters={filters || "No Filter"}/>
  )
}