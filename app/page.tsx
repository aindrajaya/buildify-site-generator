import SearchPage from "./pages/SearchPage";
import ListingPage from "./pages/ListingPage";
import Link from "next/link";

export default function Home() {
  return (
    <>
      <SearchPage />
      <Link href="/ListingPage">
        <button>Listing Page</button>
      </Link>
    </>
  );
}
