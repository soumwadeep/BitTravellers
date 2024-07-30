"use client";

import { getItineraryById } from "@/components/FirebaseFunctions";
import GlobalNoDataFound from "@/components/GlobalNoDataFound";
import GoBackButton from "@/components/GoBackButton";
import GoToTop from "@/components/GoToTop";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Swal from "sweetalert2";

const Itinerary = () => {
  useEffect(() => {
    document.title = "Itineraries | Bit Travellers";
    document.description =
      "See Your Awesome Itineraries And Plan Ahead With Our Best Guided Procedure!";
  }, []);

  const searchParams = useSearchParams();
  const iId = searchParams.get("id");
  const [itineraryInfo, setItineraryInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const itineraryRef = useRef();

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

  const handleCopy = () => {
    const element = itineraryRef.current;
    const range = document.createRange();
    range.selectNode(element);
    window.getSelection().removeAllRanges();
    window.getSelection().addRange(range);
    document.execCommand("copy");
    window.getSelection().removeAllRanges();
    Swal.fire(
      "Copied!",
      "Paste It Somewhere For Your Future Reference.",
      "success"
    );
  };

  return (
    <div>
      <GoBackButton />
      {loading ? (
        <LoadingSkeleton />
      ) : itineraryInfo ? (
        <>
          <h1 className="text-center mt-3 mb-3">Itinerary Details</h1>
          <div className="lh-lg" ref={itineraryRef}>
            <div dangerouslySetInnerHTML={{ __html: itineraryInfo }} />
          </div>
          <center>
            <button className="btn btn-warning mt-1" onClick={handleCopy}>
              <i className="bi bi-clipboard"></i> Copy
            </button>
          </center>
        </>
      ) : (
        <GlobalNoDataFound missingItem="Itinerary Data" />
      )}
      <GoToTop url={`/dashboard/itinerary?id=${iId}`} />
    </div>
  );
};

export default Itinerary;
