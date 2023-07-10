"use client"
import { useSearchParams } from "next/navigation"
import SearchPage from "../search"

export default function Page() {
  // return <div>My Post: {params.slug}</div>
  // const searchParams = useSearchParams()
  // const searchQuery = searchParams.get("searchQuery")
  // const { searchQuery } = router.query;

  // console.log(searchQuery, "data from user query");

  return(
    // <SearchPage query={searchQuery}/>
    <SearchPage />
  )
}