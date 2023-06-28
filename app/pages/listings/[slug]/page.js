"use client"
import React from "react"
import ListingPage from "../../listing";

export default function Page({ params }) {
  const id = params.slug

  return(
    <ListingPage id={id}/>
  )
}