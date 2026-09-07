"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";
import aiTravelImg from "@/img/aitravel.webp";
import LoadingSkeleton from "@/components/LoadingSkeleton";
import Swal from "sweetalert2";
import { saveItinerary } from "@/components/FirebaseFunctions";
import { useRouter } from "next/navigation";
import GoToTop from "@/components/GoToTop";

const AiPlanner = () => {
  const PLANNER_DRAFT_KEY = "aiPlannerDraft";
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
  const [progress, setProgress] = useState(5);

  useEffect(() => {
    if (!generating) {
      setProgress(5);
      return;
    }

    const interval = setInterval(() => {
      setProgress((p) => {
        if (p >= 95) return p;
        return p + Math.random() * 6;
      });
    }, 1500);

    return () => clearInterval(interval);
  }, [generating]);
  const loadingMessages = [
    "🌍 Understanding your travel preferences...",
    "📅 Designing the perfect day-by-day itinerary...",
    "✈️ Looking for the best transportation options...",
    "🏨 Searching highly rated hotels...",
    "🍽 Finding amazing restaurants and local cuisine...",
    "📍 Discovering must-visit attractions...",
    "📸 Adding hidden gems loved by locals...",
    "💰 Calculating estimated travel expenses...",
    "🧳 Optimizing your itinerary for time and budget...",
    "🚖 Planning local transportation...",
    "🎉 Adding travel tips and recommendations...",
    "✨ Final quality check before delivering your itinerary...",
  ];
  const travelTips = [
    "💡 Book flights on Tuesdays or Wednesdays for better prices.",
    "💡 Download offline maps before travelling.",
    "💡 Keep both digital and printed copies of important documents.",
    "💡 Always carry a reusable water bottle.",
    "💡 Try local food away from tourist hotspots.",
    "💡 Keep a portable power bank with you.",
    "💡 Inform your bank before international travel.",
    "💡 Learn a few basic phrases of the local language.",
    "💡 Save emergency numbers on your phone.",
    "💡 Visit popular attractions early in the morning to avoid crowds.",
  ];
  const [loadingIndex, setLoadingIndex] = useState(0);
  const itineraryRef = useRef();
  const [isDraftRestored, setIsDraftRestored] = useState(false);

  // Google redirect sign-in reloads the page. Restore the user's work before
  // they were sent away so the planner does not start over on their return.
  useEffect(() => {
    try {
      const savedDraft = localStorage.getItem(PLANNER_DRAFT_KEY);
      if (savedDraft) {
        const draft = JSON.parse(savedDraft);
        setDestination(draft.destination || "");
        setBoardingCity(draft.boardingCity || "");
        setStartDate(draft.startDate || "");
        setReturnDate(draft.returnDate || "");
        setBudget(draft.budget || "");
        setTotalMembers(draft.totalMembers || "");
        setRemarks(draft.remarks || "");
        setItinerary(draft.itinerary || "");
      }
    } catch (error) {
      console.warn("Could not restore the saved planner draft:", error);
    } finally {
      setIsDraftRestored(true);
    }
  }, []);

  // Persist each update immediately instead of waiting for form submission.
  useEffect(() => {
    if (!isDraftRestored) return;

    localStorage.setItem(
      PLANNER_DRAFT_KEY,
      JSON.stringify({
        destination,
        boardingCity,
        startDate,
        returnDate,
        budget,
        totalMembers,
        remarks,
        itinerary,
      }),
    );
  }, [
    destination,
    boardingCity,
    startDate,
    returnDate,
    budget,
    totalMembers,
    remarks,
    itinerary,
    isDraftRestored,
  ]);

  useEffect(() => {
    document.title = "AI Planner | Bit Travellers";
    document.description =
      "Discover the World Effortlessly with Bit Travellers' AI Planner!";
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setGenerating(true);
    setProgress(5);
    setLoadingIndex(0);
    setSeconds(0);
    window.scrollTo(0, document.body.scrollHeight);

    const prompt = `
You are an expert travel planner.

Generate a complete travel itinerary in VALID HTML.

Use:

<h2>
<h3>
<p>
<ul>
<li>
<table>

Do NOT use markdown.

Destination: ${destination}

Boarding City: ${boardingCity}

Start Date: ${startDate}

Return Date: ${returnDate}

Budget: ${budget} USD

Travellers: ${totalMembers}

Remarks:
${remarks}

Include:

- Transportation
- Hotels
- Local transport
- Attractions
- Food
- Day-wise itinerary
- Estimated cost breakdown
- Tips

Ensure total cost stays within budget.
`;
    try {
      const response = await fetch("/api/itinerary", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          prompt,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(data.error || "Failed to generate itinerary.");
      }

      setProgress(100);
      setItinerary(data.text);
      setTimeout(() => {
        itineraryRef.current?.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }, 300);
    } catch (error) {
      console.error("Error generating itinerary:", error);
      Swal.fire(
        "Error",
        "Something went wrong while generating the itinerary.",
        "error",
      );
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
        itinerary,
      );
      if (response.data) {
        Swal.fire(
          "Itinerary Added Successfully!",
          "Taking You To Dashboard...",
          "success",
        );
        router.push("/dashboard");
      } else {
        Swal.fire(
          "We Were Unable To Add Itinerary!",
          `${response.error}. Please Try Again...`,
          "error",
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
      "success",
    );
  };

  useEffect(() => {
    const intervalId = setInterval(() => {
      setSession(localStorage.getItem("Session"));
    }, 2000);
    return () => clearInterval(intervalId);
  }, [session]);

  useEffect(() => {
    setUserEmail(localStorage.getItem("UserEmail"));
    setUserName(localStorage.getItem("UserName"));
    setUserPhoto(localStorage.getItem("UserPhoto"));
  }, []);
  const [seconds, setSeconds] = useState(0);

  useEffect(() => {
    if (!generating) {
      setSeconds(0);
      return;
    }

    const timer = setInterval(() => {
      setSeconds((s) => s + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, [generating]);
  useEffect(() => {
    if (!generating) return;

    const interval = setInterval(() => {
      setLoadingIndex((prev) => (prev + 1) % loadingMessages.length);
    }, 3500);

    return () => clearInterval(interval);
  }, [generating]);

  return (
    <div>
      <div className="row">
        {/* Form Section */}
        <div className="col-md-6">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <form className="mt-3" onSubmit={handleSubmit}>
                  {/* Destination */}
                  <div className="mb-3">
                    <label htmlFor="Destination" className="form-label">
                      Let's Start With Your Planned Destination.
                    </label>
                    <input
                      disabled={generating}
                      type="text"
                      className="form-control"
                      placeholder="Please Enter Your Destination Here"
                      value={destination}
                      onChange={(e) => setDestination(e.target.value)}
                      required
                    />
                  </div>
                  {/* Boarding City */}
                  <div className="mb-3">
                    <label htmlFor="BoardingCity" className="form-label">
                      From Where Do You Want To Go?
                    </label>
                    <input
                      disabled={generating}
                      type="text"
                      className="form-control"
                      placeholder="Please Enter Your Boarding City's Name Here"
                      value={boardingCity}
                      onChange={(e) => setBoardingCity(e.target.value)}
                      required
                    />
                  </div>
                  {/* Dates */}
                  <div className="mb-3">
                    <label htmlFor="StartDate" className="form-label">
                      Your Expected Journey Starting Date
                    </label>
                    <input
                      disabled={generating}
                      type="date"
                      className="form-control"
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
                      disabled={generating}
                      type="date"
                      className="form-control"
                      value={returnDate}
                      onChange={(e) => setReturnDate(e.target.value)}
                      required
                    />
                  </div>
                  {/* Travellers */}
                  <div className="mb-3">
                    <label htmlFor="Total Travellers" className="form-label">
                      How Many Travellers Are Going Including You?
                    </label>
                    <input
                      disabled={generating}
                      type="number"
                      className="form-control"
                      min={1}
                      max={50}
                      value={totalMembers}
                      onChange={(e) => setTotalMembers(e.target.value)}
                      required
                    />
                  </div>
                  {/* Budget */}
                  <div className="mb-3">
                    <label htmlFor="Budget" className="form-label">
                      Great! Now Tell Me, What Is Your Maximum Budget In USD
                    </label>
                    <div className="input-group mb-3">
                      <span className="input-group-text">$</span>
                      <input
                        disabled={generating}
                        type="number"
                        className="form-control"
                        value={budget}
                        onChange={(e) => setBudget(e.target.value)}
                        required
                      />
                      <span className="input-group-text">.00</span>
                    </div>
                  </div>
                  {/* Remarks */}
                  <div className="mb-3">
                    <label htmlFor="Remarks" className="form-label">
                      Any Remarks
                    </label>
                    <textarea
                      disabled={generating}
                      className="form-control"
                      placeholder="Include Some 5 Star Hotels."
                      value={remarks}
                      onChange={(e) => setRemarks(e.target.value)}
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
        {/* Image Section */}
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
      {/* Result Section */}
      <div className="row">
        {generating && (
          <div className="col-12 mt-5">
            <div className="card shadow-lg border-0 rounded-4 p-4">
              <div className="text-center">
                <div className="spinner-border text-success mb-3" role="status">
                  <span className="visually-hidden">Loading...</span>
                </div>

                <h3 className="fw-bold">🌍 Creating Your Dream Journey</h3>

                <p className="text-muted mt-2">
                  Our AI is carefully planning your perfect trip.
                </p>
                <p className="small text-secondary mt-2">
                  Every itinerary is generated uniquely based on your
                  destination, travel dates, budget and preferences. No two
                  itineraries are exactly the same.
                </p>
              </div>

              <div className="mt-4">
                <h6 className="text-success fw-bold">
                  {loadingMessages[loadingIndex]}
                </h6>
              </div>

              <div className="progress mt-3" style={{ height: "12px" }}>
                <div
                  className="progress-bar progress-bar-striped progress-bar-animated bg-success"
                  style={{ width: `${progress}%` }}
                >
                  {progress < 25 && "Preparing..."}

                  {progress >= 25 && progress < 50 && "Searching..."}

                  {progress >= 50 && progress < 75 && "Planning..."}

                  {progress >= 75 && progress < 95 && "Finalizing..."}

                  {progress >= 95 && "Almost Ready..."}
                </div>
              </div>
              <div className="mt-4">
                <h6 className="fw-bold mb-3">AI Progress</h6>

                <ul className="list-group">
                  <li className="list-group-item">
                    {loadingIndex >= 0 ? "✅" : "⏳"} Understanding your request
                  </li>

                  <li className="list-group-item">
                    {loadingIndex >= 2 ? "✅" : "⏳"} Finding attractions
                  </li>

                  <li className="list-group-item">
                    {loadingIndex >= 4 ? "✅" : "⏳"} Searching hotels
                  </li>

                  <li className="list-group-item">
                    {loadingIndex >= 6 ? "✅" : "⏳"} Planning day-wise schedule
                  </li>

                  <li className="list-group-item">
                    {loadingIndex >= 8 ? "✅" : "⏳"} Calculating travel costs
                  </li>

                  <li className="list-group-item">
                    {loadingIndex >= 10 ? "✅" : "⏳"} Finalizing itinerary
                  </li>
                </ul>
              </div>

              <div className="d-flex justify-content-between mt-3">
                <small className="text-muted">⏱ Elapsed: {seconds}s</small>

                <small className="text-success">AI Working...</small>
              </div>

              <div className="alert alert-info mt-4 rounded-4">
                <strong>💡 Travel Tip</strong>

                <br />

                {travelTips[loadingIndex % travelTips.length]}
              </div>
              <LoadingSkeleton />
            </div>
          </div>
        )}
        {itinerary && !generating && (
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
