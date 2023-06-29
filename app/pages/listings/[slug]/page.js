"use client"
import React from "react"
import ListingPage from "../../listing";

export default function Page({ params }) {
  const id = params.slug
  // console.log(id, "data from page")

  return(
    <ListingPage id={id}/>
  )
}