"use client";

import {
  deleteItinerary,
  getAllItineraries,
} from "@/components/FirebaseFunctions";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import Link from "next/link";
import { useEffect, useState } from "react";
import Swal from "sweetalert2";

const ItineraryCard = () => {
  const [itineraries, setItineraries] = useState([]);
  const [filteredItineraries, setFilteredItineraries] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [user, setUser] = useState("");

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
      const userItineraries = allItineraries.data.filter(
        (itinerary) => itinerary.UserEmail === user
      );
      const sortedItineraries = userItineraries.sort(
        (a, b) => b.CreatedAt.seconds - a.CreatedAt.seconds
      );
      setItineraries(sortedItineraries);
      setFilteredItineraries(sortedItineraries);
    } else {
      console.log("Failed to fetch itineraries.");
    }
    setLoading(false);
  };

  const handleDelete = async (id) => {
    Swal.fire({
      title: "Are You Sure?",
      text: "You Won't Be Able To Revert This!",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Delete It!",
    }).then((result) => {
      if (result.isConfirmed) {
        deleteItineraryCall(id);
      }
    });
  };

  const deleteItineraryCall = async (id) => {
    const response = await deleteItinerary(id);
    if (response.error) {
      Swal.fire(
        "Failed To Delete This Itinerary!",
        "Please Try Again.",
        "error"
      );
    } else {
      Swal.fire(
        "Itinerary Deleted Successfully!",
        "Taking You Back.",
        "success"
      );
      fetchItineraries();
    }
  };

  useEffect(() => {
    setUser(localStorage.getItem("UserEmail"));
    fetchItineraries();
  }, [user]);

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
      <div className="row">
        <div className="col-md-4">
          <div className="card text-capitalize shadow rounded text-center lh-lg mb-3">
            <h5 className="card-header text-danger-emphasis">
              Create A New Trip
            </h5>
            <div className="card-body">
              <h4 className="card-title text-success fst-italic">
                "Create Another Awesome Trip"
              </h4>
              <p className="card-text">
                Start Creating Your Very Own New Exciting Trip By Just Clicking
                The Button Below.
              </p>
              <Link href="/ai-planner" className="btn btn-success">
                <i className="bi bi-plus-circle-fill"></i> Create
              </Link>
            </div>
          </div>
        </div>
        {loading ? (
          <LoadingSkeleton />
        ) : filteredItineraries.length === 0 ? (
          <p className="fw-semibold text-center text-danger">
            No Itineraries Found With This Keyword.Please Try To Create One.
          </p>
        ) : (
          filteredItineraries.map((itinerary, index) => (
            <div className="col-md-4" key={index}>
              <div className="card text-capitalize shadow rounded text-center lh-lg mb-3">
                <h6 className="card-header text-danger-emphasis">
                  Itinerary Id: {itinerary.id}
                </h6>
                <div className="card-body">
                  <h4 className="card-title text-success fst-italic">
                    "Round Trip From {itinerary.BoardingCity} To{" "}
                    {itinerary.Destination}"
                  </h4>
                  <p className="card-text">
                    <span className="text-primary-emphasis">Journey Date:</span>{" "}
                    {formatDate(itinerary.StartDate)} to{" "}
                    {formatDate(itinerary.ReturnDate)}
                    <br />
                    <span className="text-primary-emphasis">
                      No. Of Travellers:{" "}
                    </span>
                    {itinerary.TotalMembers ? itinerary.TotalMembers : "1"}
                    <br />
                    <span className="text-primary-emphasis">Budget:</span> $
                    {itinerary.Budget}
                    <br />
                    <span className="text-primary-emphasis">Remarks: </span>
                    {itinerary.Remarks ? itinerary.Remarks : "NA"}
                    <br />
                  </p>
                  <Link
                    href={`/dashboard/itinerary?id=${itinerary.id}`}
                    className="btn btn-primary mb-2"
                  >
                    <i className="bi bi-file-earmark-richtext-fill"></i> View
                  </Link>
                  &nbsp;
                  {/* <Link
                    href={`/dashboard/planning?id=${itinerary.id}`}
                    className="btn btn-success mb-2"
                  >
                    <i className="bi bi-chevron-double-right"></i> Plan
                  </Link>
                  &nbsp; */}
                  <button
                    className="btn btn-danger mb-2"
                    onClick={() => handleDelete(itinerary.id)}
                  >
                    <i className="bi bi-trash-fill"></i> Delete
                  </button>
                </div>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default ItineraryCard;
