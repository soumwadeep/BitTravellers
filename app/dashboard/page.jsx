import DownloadApp from "@/components/DownloadApp";
import GoToTop from "@/components/GoToTop";
import ItineraryCard from "@/components/ItineraryCard";

export const metadata = {
  title: "Dashboard | Bit Travellers",
  description:
    "Continue Planning Your Dream Journey Via Bit Traveller's Exclusive Dashboard!",
};

const Dashboard = () => {
  return (
    <div>
      <h1 className="text-center">My Dashboard</h1>
      <h2>Your Saved Itineraries</h2>
      <ItineraryCard />
      <DownloadApp/>
      <GoToTop/>
    </div>
  );
};

export default Dashboard;
