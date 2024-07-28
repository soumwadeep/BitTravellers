"use client";

import { getItineraryById } from "@/components/FirebaseFunctions";
import GlobalNoDataFound from "@/components/GlobalNoDataFound";
import GoBackButton from "@/components/GoBackButton";
import GoToTop from "@/components/GoToTop";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";

const Itinerary = () => {
  const searchParams = useSearchParams();
  const iId = searchParams.get("id");
  const [itineraryInfo, setItineraryInfo] = useState(null);
  const [loading, setLoading] = useState(true);

  const fetchItineraryData = async () => {
    try {
      const itiData = await getItineraryById(iId);
      if (itiData?.data) {
        setItineraryInfo(itiData.data.Itinerary);
        // console.log(itiData);
      } else {
        console.error("Failed To Fetch Itinerary Data");
      }
    } catch (err) {
      console.error("An error occurred:", err);
      Swal.fire(
        "We Were Unable To Fetch The Data Currently!",
        "Please Refresh The Page...",
        "error"
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (iId) {
      fetchItineraryData();
    }
  }, [iId]);

  return (
    <div>
      <GoBackButton />
      {loading ? (
        <LoadingSkeleton />
      ) : itineraryInfo ? (
        <>
          <h1 className="text-center mt-3 mb-3">Itinerary Id: {iId}</h1>
          <div dangerouslySetInnerHTML={{ __html: itineraryInfo }} />
        </>
      ) : (
        <GlobalNoDataFound missingItem="Itinerary Data" />
      )}
      <GoToTop url={`/dashboard/itinerary?id=${iId}`} />
    </div>
  );
};

export default Itinerary;
