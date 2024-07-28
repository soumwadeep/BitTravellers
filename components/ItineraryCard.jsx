"use client";

import { getAllItineraries } from "@/components/FirebaseFunctions";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import Link from "next/link";
import { useEffect, useState } from "react";

const ItineraryCard = () => {
  const [itineraries, setItineraries] = useState([]);
  const [filteredItineraries, setFilteredItineraries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    const options = { day: "numeric", month: "long", year: "numeric" };
    return date
      .toLocaleDateString("en-GB", options)
      .replace(/ /g, " ")
      .replace(",", "");
  };

  const fetchItineraries = async () => {
    const allItineraries = await getAllItineraries();
    if (allItineraries.data) {
      const sortedItineraries = allItineraries.data.sort(
        (a, b) => b.CreatedAt.seconds - a.CreatedAt.seconds
      );
      setItineraries(sortedItineraries);
      setFilteredItineraries(sortedItineraries);
    } else {
      console.log("Failed to fetch itineraries.");
    }
    setLoading(false);
  };

  useEffect(() => {
    fetchItineraries();
  }, []);

  useEffect(() => {
    const lowerCaseQuery = searchQuery.toLowerCase();
    const filtered = itineraries.filter((itinerary) => {
      return Object.values(itinerary).some((value) =>
        value.toString().toLowerCase().includes(lowerCaseQuery)
      );
    });
    // console.log(filtered);
    setFilteredItineraries(filtered);
  }, [searchQuery, itineraries]);

  return (
    <div>
      <div className="mb-3">
        <input
          type="text"
          className="form-control"
          placeholder="Search itineraries with any keyword here"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
      </div>
      {loading ? (
        <LoadingSkeleton />
      ) : filteredItineraries.length === 0 ? (
        <p className="fw-semibold text-center text-danger">
          No Itineraries Found.
        </p>
      ) : (
        filteredItineraries.map(
          (itinerary, index) =>
            index % 2 === 0 && (
              <div className="row" key={index}>
                {filteredItineraries
                  .slice(index, index + 2)
                  .map((itinerary, idx) => (
                    <div className="col-md-4" key={idx}>
                      <div className="card text-capitalize shadow rounded text-center lh-lg">
                        <h5 className="card-header">
                          Itinerary Id: {itinerary.id}
                        </h5>
                        <div className="card-body">
                          <h5 className="card-title">
                            Round Trip From {itinerary.BoardingCity} To{" "}
                            {itinerary.Destination}
                          </h5>
                          <p className="card-text">
                            Journey Date: {formatDate(itinerary.StartDate)} to{" "}
                            {formatDate(itinerary.ReturnDate)}
                            <br />
                            Budget: ${itinerary.Budget}
                          </p>
                          <Link
                            href={`/dashboard/itinerary?id=${itinerary.id}`}
                            className="btn btn-primary mb-2"
                          >
                            <i className="bi bi-file-earmark-richtext-fill"></i>{" "}
                            View
                          </Link>
                          &nbsp;
                          <Link
                            href={`/dashboard/planning?id=${itinerary.id}`}
                            className="btn btn-success mb-2"
                          >
                            <i className="bi bi-chevron-double-right"></i> Plan
                          </Link>
                          &nbsp;
                          <Link href="/" className="btn btn-danger mb-2">
                            <i className="bi bi-trash-fill"></i> Delete
                          </Link>
                        </div>
                      </div>
                    </div>
                  ))}
              </div>
            )
        )
      )}
    </div>
  );
};

export default ItineraryCard;
