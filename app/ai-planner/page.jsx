"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import aiTravelImg from "@/img/aitravel.webp";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import { GoogleGenerativeAI } from "@google/generative-ai";
import Swal from "sweetalert2";
import { saveItinerary } from "@/components/FirebaseFunctions";
import { useRouter } from "next/navigation";
import GoToTop from "@/components/GoToTop";

const AiPlanner = () => {
  const router = useRouter();
  const [destination, setDestination] = useState("");
  const [boardingCity, setBoardingCity] = useState("");
  const [startDate, setStartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [budget, setBudget] = useState("");
  const [itinerary, setItinerary] = useState("");
  const [generating, setGenerating] = useState(false);
  const [totalMembers, setTotalMembers] = useState("");
  const [remarks, setRemarks] = useState("");
  const [session, setSession] = useState("");
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhoto, setUserPhoto] = useState("");
  const [addingUp, setAddingUp] = useState(false);
  const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const itineraryRef = useRef();

  useEffect(() => {
    document.title = "AI Planner | Bit Travellers";
    document.description =
      "Discover the World Effortlessly with Bit Travellers' AI Planner!";
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGenerating(true);
    window.scrollTo(0, document.body.scrollHeight);
    const prompt = `Create a detailed travel itinerary for a trip to ${destination} from ${boardingCity}, starting on ${startDate} and returning on ${returnDate}, with a budget of ${budget} USD for ${totalMembers} travellers in total. ${
      remarks
        ? "Follow this remark for generating better results: " + remarks
        : ""
    } The itinerary should include:
    Best Travel Options: Information on the most cost-effective and comfortable travel lis (flight, train, bus, car, etc.), including departure and return dates, airlines or transportation providers,timings and prices.
Accommodation: Recommendations for affordable and comfortable hotels, hostels, or Airbnb with their prices and amenities listed.
Transportation: Details on local transportation lis like metros, trains, buses, and taxis, including schedules, costs, and tips for navigating.
Tourist Attractions: A list of must-see tourist places, including entry fees, best times to visit, and any special tips.
Food: Suggestions for local foods to try, including popular restaurants, street food stalls, and specialty dishes, along with approximate prices.
Daily Itinerary: A day-by-day breakdown of activities, including time allocations for each activity, travel time between locations, and any special considerations.
Additional Tips: Any other relevant information such as local customs, weather considerations, packing tips, and safety advice.
Ensure that the total cost remains within the specified budget and that the itinerary is realistic and enjoyable.
Format the response in HTML. Use <strong> for bold text and <ul><li> for lists.`;

    try {
      const result = await model.generateContent(prompt);
      const response = await result.response;
      const text = await response.text();
      setItinerary(text);
    } catch (error) {
      console.error("Error generating itinerary:", error);
    } finally {
      setGenerating(false);
    }
  };

  const handleSave = async (e) => {
    e.preventDefault();
    setAddingUp(true);
    try {
      const response = await saveItinerary(
        userName,
        userEmail,
        userPhoto,
        destination,
        boardingCity,
        startDate,
        returnDate,
        totalMembers,
        budget,
        remarks,
        itinerary
      );
      if (response.data) {
        Swal.fire(
          "Itinerary Added Successfully!",
          "Taking You To Dashboard...",
          "success"
        );
        router.push("/dashboard");
      } else {
        Swal.fire(
          "We Were Unable To Add Itinerary!",
          `${response.error}. Please Try Again...`,
          "error"
        );
      }
    } catch (err) {
      console.log(err);
    } finally {
      setAddingUp(false);
    }
  };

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

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSession(localStorage.getItem("Session"));
    }, 2000); // 2000 ms = 2 seconds

    // Cleanup function to clear the interval when the component unmounts
    return () => clearInterval(intervalId);
  }, [session]);

  useEffect(() => {
    setUserEmail(localStorage.getItem("UserEmail"));
    setUserName(localStorage.getItem("UserName"));
    setUserPhoto(localStorage.getItem("UserPhoto"));
  }, []);

  return (
    <div>
      <div className="row">
        <div className="col-md-6">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <form className="mt-3" onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label htmlFor="Destination" className="form-label">
                      Let's Start With Your Planned Destination.
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Please Enter Your Destination Here"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="BoardingCity" className="form-label">
                      From Where Do You Want To Go?
                    </label>
                    <input
                      type="text"
                      className="form-control"
                      placeholder="Please Enter Your Boarding City's Name Here"
                      value={boardingCity}
                      onChange={(e) => setBoardingCity(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="StartDate" className="form-label">
                      Your Expected Journey Starting Date
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      placeholder="Please Enter Your Expected Starting Date"
                      value={startDate}
                      onChange={(e) => setStartDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="ReturnDate" className="form-label">
                      Your Expected Return Date
                    </label>
                    <input
                      type="date"
                      className="form-control"
                      placeholder="Please Enter Your Expected Returning Date"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="Total Travellers" className="form-label">
                      How Many Travellers Are Going Including You?
                    </label>
                    <input
                      type="number"
                      className="form-control"
                      placeholder="Please Enter Total No. Of Travellers Here"
                      min={1}
                      max={50}
                      value={totalMembers}
                      onChange={(e) => setTotalMembers(e.target.value)}
                      required
                    />
                  </div>
                  <div className="mb-3">
                    <label htmlFor="Budget" className="form-label">
                      Great! Now Tell Me, What Is Your Maximum Budget In USD
                    </label>
                    <div className="input-group mb-3">
                      <span className="input-group-text">$</span>
                      <input
                        type="number"
                        className="form-control"
                        aria-label="Amount (to the nearest dollar)"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        required
                      />
                      <span className="input-group-text">.00</span>
                    </div>
                  </div>
                  <div className="mb-3">
                    <label htmlFor="Remarks" className="form-label">
                      Any Remarks
                    </label>
                    <textarea
                      type="text"
                      className="form-control"
                      aria-label="remarks"
                      placeholder="Include Some 5 Star Hotels."
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
                      required
                    />
                  </div>
                  <button
                    type="submit"
                    className="btn btn-success"
                    disabled={generating}
                  >
                    {generating ? "Generating..." : "Generate Itinerary"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6 dont-show">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <Image
                  src={aiTravelImg}
                  alt="AI Travel"
                  className="shadow-lg rounded"
                  placeholder="blur"
                  id="animateimg"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="row">
        {generating ? (
          <>
            <h5 className="text-center mt-2">
              Grab A Coffee! We're Crafting Your Perfect Itinerary...
            </h5>
            <LoadingSkeleton />
          </>
        ) : (
          ""
        )}
        {itinerary && (
          <>
            <div
              className="mt-5 rounded shadow-lg p-5 lh-lg"
              ref={itineraryRef}
            >
              <div dangerouslySetInnerHTML={{ __html: itinerary }} />
            </div>
            <center>
              <div className="row">
                <div className="col-md-6">
                  <button
                    className="btn btn-warning mt-2 text-center"
                    onClick={handleCopy}
                  >
                    <i className="bi bi-clipboard"></i> Copy
                  </button>
                </div>
                <div className="col-md-6">
                  {session === "Signed In" ? (
                    <button
                      className="btn btn-success mt-2 text-center"
                      onClick={handleSave}
                      disabled={addingUp}
                    >
                      <i className="bi bi-cloud-arrow-down"></i>{" "}
                      {addingUp ? "Saving..." : "Save"}
                    </button>
                  ) : (
                    <p className="text-danger lh-lg">
                      Sign in to save your trip and get access to all the
                      features of our platform.
                    </p>
                  )}
                </div>
              </div>
            </center>
          </>
        )}
      </div>
      <GoToTop />
    </div>
  );
};

export default AiPlanner;
