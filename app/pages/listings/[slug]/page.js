"use client"
import React, {useEffect, useState} from "react"
import Image from "next/image"
import ListingDetails from "@/app/components/ListingDetails"

//Assets
import embedLogo from "../../../../public/assets/icons/embedly.svg";
import layer2logo from "../../../../public/assets/icons/Layer2.svg";
import ListingPage from "../../listing";

export default function Page({ params }) {
  // return <div>My Post: {params.slug}</div>

  // const [dataFromServer, setDataFromServer] = useState();
  // console.log(dataFromServer, "dat building dari server search")

  // useEffect(() => {
  //   fetchData();
  // });
  // console.log(params.slug, "dataq return dari server")
  const id = params.slug
  const fetchData = async () => {
    try {
      const response = await fetch(`http://localhost:3000/api/buildings/detailbuilding?id=${id}`);
      const data = await response.json();
      setDataFromServer(data);
    } catch (error) {
      console.error('Error fetching data:', error);
    }
  }

  return(
    <ListingPage id={id}/>
  )
}


