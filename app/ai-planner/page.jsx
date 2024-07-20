"use client";

import { GoogleGenerativeAI } from "@google/generative-ai";
import Image from "next/image";
import { useState, useEffect } from "react";
import aiTravelImg from "@/img/aitravel.webp";
import LoadingSkeleton from "@/components/LoadingSkeleton";

const AiPlanner = () => {
  const [destination, setDestination] = useState("");
  const [boardingCity, setBoardingCity] = useState("");
  const [startDate, setStartDate] = useState("");
  const [returnDate, setReturnDate] = useState("");
  const [budget, setBudget] = useState("");
  const [itinerary, setItinerary] = useState("");
  const [generating, setGenerating] = useState(false);

  useEffect(() => {
    document.title = "AI Planner | Bit Travellers";
    document.description =
      "Discover the World Effortlessly with Bit Travellers' AI Planner!";
  }, []);

  const API_KEY = process.env.NEXT_PUBLIC_GEMINI_API_KEY;
  const genAI = new GoogleGenerativeAI(API_KEY);
  const model = genAI.getGenerativeModel({ model: "gemini-1.5-flash" });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGenerating(true);
    const prompt = `Create a detailed travel itinerary for a trip to ${destination} from ${boardingCity}, starting on ${startDate} and returning on ${returnDate}, with a budget of ${budget} USD. The itinerary should include:
Flights: Information on the most cost-effective flights, including departure and return dates, airlines, and prices.
Accommodation: Recommendations for budget-friendly hotels, hostels, or Airbnb options with prices and amenities listed.
Transportation: Details on local transportation options like metros, trains, buses, and taxis, including schedules, costs, and tips for navigating.
Tourist Attractions: A list of must-see tourist places, including entry fees, best times to visit, and any special tips.
Food: Suggestions for local foods to try, including popular restaurants, street food stalls, and specialty dishes, along with approximate prices.
Daily Itinerary: A day-by-day breakdown of activities, including time allocations for each activity, travel time between locations, and any special considerations.
Additional Tips: Any other relevant information such as local customs, weather considerations, packing tips, and safety advice.
Ensure that the total cost remains within the specified budget and that the itinerary is realistic and enjoyable.
Format the response in HTML. Use <strong> for bold text and <ul><li> for lists.`;
    const result = await model.generateContent(prompt);
    const response = await result.response;
    console.log(response);
    const text = await response.text();
    setItinerary(text);
    setGenerating(false);
  };

  return (
    <div>
      <div className="row">
        <div className="col-md-6">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <h1>AI Traveller</h1>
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
                  {/* <p className="lh-lg">
                    Thanks for Your Patience! Now Just Click On the Generate
                    Itinerary Button and Relax. Have a Cup of Coffee While I
                    Generate Your Exclusive Full Itinerary, from the Best
                    Flights to Book to Hotels and Tourist Places, Each and
                    Everything within your Budget.
                  </p> */}
                  <button type="submit" className="btn btn-success">
                    {generating ? "Generating..." : "Generate Itinerary"}
                  </button>
                </form>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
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
            <h5 className="text-center">Generating Best Itinerary Now...</h5>
            <LoadingSkeleton />
          </>
        ) : (
          ""
        )}
        {itinerary && (
          <div className="mt-5 rounded shadow-lg p-5 lh-lg">
            <div dangerouslySetInnerHTML={{ __html: itinerary }} />
          </div>
        )}
      </div>
    </div>
  );
};

export default AiPlanner;
