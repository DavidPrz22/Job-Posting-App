import SideBar from "./components/SideBarListings/sideBar"
import ListingContent from "./components/ListingDetails/ListingContent"
import SearchSection from "./components/SearchSection/searchSection"

function App() {
  return (
    <div className="main h-screen bg-gray-200">

        <SearchSection />

        <div className="grid grid-cols-[minmax(350px,25%)_minmax(500px,1fr)] h-[70%] max-h-[70%] w-4/5 mx-auto -mt-5 shadow-xl">
          <SideBar />
          <ListingContent />
        </div>
    </div>
  )
}

export default App
