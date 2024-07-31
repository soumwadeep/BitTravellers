"use client";

import Image from "next/image";
import planImg from "@/img/plan.webp";
import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { getAllPlannings, savePlanning } from "@/components/FirebaseFunctions";
import GoBackButton from "@/components/GoBackButton";
import Swal from "sweetalert2";
import { useRouter } from "next/navigation";
import Link from "next/link";

const Planning = () => {
  useEffect(() => {
    document.title = "Planning | Bit Travellers";
    document.description =
      "Start Planning Ahead With Our Best Guided Procedure!";
  }, []);

  const searchParams = useSearchParams();
  const iId = searchParams.get("id");
  const router = useRouter();
  const [addingUp, setAddingUp] = useState(false);
  const [user, setUser] = useState("");
  const [step, setStep] = useState(1);
  const [analysis, setAnalysis] = useState([]);
  const [formData, setFormData] = useState({
    govtDocs: "",
    tickets: "",
    transportType: "",
    accommodation: "",
    insurance: "",
    healthPrecautions: "",
    packingList: "",
    localTransport: "",
    dailyActivities: "",
    diningReservations: "",
    budget: "",
    specialNeeds: "",
    localInfo: "",
  });
  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(true);

  const fetchPlannings = async () => {
    const allPlannings = await getAllPlannings();
    if (allPlannings.data) {
      const userPlannings = allPlannings.data.filter(
        (planning) => planning.ItineraryId === iId
      );
      const sortedPlannings = userPlannings.sort(
        (a, b) => b.CreatedAt.seconds - a.CreatedAt.seconds
      );
      // console.log(sortedPlannings);
      setAnalysis(sortedPlannings);
    } else {
      console.log("Failed to fetch plannings.");
    }
    setLoading(false);
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setAddingUp(true);
    try {
      const response = await savePlanning(
        formData.govtDocs,
        formData.tickets,
        formData.transportType,
        formData.accommodation,
        formData.insurance,
        formData.healthPrecautions,
        formData.packingList,
        formData.localTransport,
        formData.dailyActivities,
        formData.diningReservations,
        formData.budget,
        formData.specialNeeds,
        formData.localInfo,
        iId,
        user
      );
      if (response.data) {
        Swal.fire(
          "We Are Analysing Your Answers...",
          "Taking You To Analysis Report Section!",
          "success"
        );
        router.push(`/dashboard/planning/analysis?iId=${iId}`);
      } else {
        Swal.fire(
          "We Were Unable To Analyse!",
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

  useEffect(() => {
    fetchPlannings();
    setUser(localStorage.getItem("UserEmail"));
  }, [user, iId]);

  const validateStep = () => {
    let stepErrors = {};

    switch (step) {
      case 1:
        if (!formData.govtDocs) stepErrors.govtDocs = "This field is required.";
        if (!formData.tickets) stepErrors.tickets = "This field is required.";
        if (formData.tickets === "yes" && !formData.transportType)
          stepErrors.transportType = "Please specify the transport type.";
        if (!formData.accommodation)
          stepErrors.accommodation = "This field is required.";
        if (!formData.insurance)
          stepErrors.insurance = "This field is required.";
        if (!formData.healthPrecautions)
          stepErrors.healthPrecautions = "This field is required.";
        if (!formData.packingList)
          stepErrors.packingList = "This field is required.";
        break;
      case 2:
        if (!formData.localTransport)
          stepErrors.localTransport = "This field is required.";
        if (!formData.dailyActivities)
          stepErrors.dailyActivities = "This field is required.";
        if (!formData.diningReservations)
          stepErrors.diningReservations = "This field is required.";
        if (!formData.budget) stepErrors.budget = "This field is required.";
        if (!formData.specialNeeds)
          stepErrors.specialNeeds = "This field is required.";
        if (!formData.localInfo)
          stepErrors.localInfo = "This field is required.";
        break;
      default:
        break;
    }

    setErrors(stepErrors);
    return Object.keys(stepErrors).length === 0;
  };

  const handleNext = () => {
    if (validateStep()) {
      setStep(step + 1);
    }
  };

  const handleBack = () => {
    setStep(step - 1);
  };

  const renderStep = () => {
    if (step === 1) {
      return (
        <>
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Do you have all required government documents (passport, visas,
              ID)?
            </label>
            <select
              className={`form-select ${errors.govtDocs ? "is-invalid" : ""}`}
              name="govtDocs"
              value={formData.govtDocs}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.govtDocs && (
              <div className="invalid-feedback">{errors.govtDocs}</div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Have you booked your transportation tickets?
            </label>
            <select
              className={`form-select ${errors.tickets ? "is-invalid" : ""}`}
              name="tickets"
              value={formData.tickets}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.tickets && (
              <div className="invalid-feedback">{errors.tickets}</div>
            )}
            {formData.tickets === "yes" && (
              <input
                type="text"
                className={`form-control mt-2 ${
                  errors.transportType ? "is-invalid" : ""
                }`}
                placeholder="Please specify: Flights, Trains, Buses"
                name="transportType"
                value={formData.transportType}
                onChange={handleChange}
                required
              />
            )}
            {errors.transportType && (
              <div className="invalid-feedback">{errors.transportType}</div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Have you booked your accommodation?
            </label>
            <select
              className={`form-select ${
                errors.accommodation ? "is-invalid" : ""
              }`}
              name="accommodation"
              value={formData.accommodation}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.accommodation && (
              <div className="invalid-feedback">{errors.accommodation}</div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">Do you have travel insurance?</label>
            <select
              className={`form-select ${errors.insurance ? "is-invalid" : ""}`}
              name="insurance"
              value={formData.insurance}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.insurance && (
              <div className="invalid-feedback">{errors.insurance}</div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Are there any required vaccinations or health precautions?
            </label>
            <select
              className={`form-select ${
                errors.healthPrecautions ? "is-invalid" : ""
              }`}
              name="healthPrecautions"
              value={formData.healthPrecautions}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.healthPrecautions && (
              <div className="invalid-feedback">{errors.healthPrecautions}</div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Have you prepared your packing list? (clothing, toiletries,
              electronics)
            </label>
            <select
              className={`form-select ${
                errors.packingList ? "is-invalid" : ""
              }`}
              name="packingList"
              value={formData.packingList}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.packingList && (
              <div className="invalid-feedback">{errors.packingList}</div>
            )}
          </div>
        </>
      );
    } else if (step === 2) {
      return (
        <>
          <div className="col-md-6 mb-3">
            <label className="form-label">
              How will you get to the airport/train station?
            </label>
            <input
              type="text"
              className={`form-control ${
                errors.localTransport ? "is-invalid" : ""
              }`}
              name="localTransport"
              value={formData.localTransport}
              onChange={handleChange}
              required
            />
            {errors.localTransport && (
              <div className="invalid-feedback">{errors.localTransport}</div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Have you planned your daily activities and attractions?
            </label>
            <select
              className={`form-select ${
                errors.dailyActivities ? "is-invalid" : ""
              }`}
              name="dailyActivities"
              value={formData.dailyActivities}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.dailyActivities && (
              <div className="invalid-feedback">{errors.dailyActivities}</div>
            )}
          </div>
          <div className="col-md-6 mb-3">
            <label className="form-label">
              Do you have any dining reservations?
            </label>
            <select
              className={`form-select ${
                errors.diningReservations ? "is-invalid" : ""
              }`}
              name="diningReservations"
              value={formData.diningReservations}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.diningReservations && (
              <div className="invalid-feedback">
                {errors.diningReservations}
              </div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              What is your current budget for this trip?(In USD)
            </label>
            <input
              type="number"
              className={`form-control ${errors.budget ? "is-invalid" : ""}`}
              name="budget"
              value={formData.budget}
              onChange={handleChange}
              required
            />
            {errors.budget && (
              <div className="invalid-feedback">{errors.budget}</div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Do you have any special preferences or needs? (accessibility,
              pet-friendly accommodations)
            </label>
            <input
              type="text"
              className={`form-control ${
                errors.specialNeeds ? "is-invalid" : ""
              }`}
              name="specialNeeds"
              value={formData.specialNeeds}
              onChange={handleChange}
              required
            />
            {errors.specialNeeds && (
              <div className="invalid-feedback">{errors.specialNeeds}</div>
            )}
          </div>

          <div className="col-md-6 mb-3">
            <label className="form-label">
              Would you like to know more about local customs, weather, or
              language tips?
            </label>
            <select
              className={`form-select ${errors.localInfo ? "is-invalid" : ""}`}
              name="localInfo"
              value={formData.localInfo}
              onChange={handleChange}
              required
            >
              <option value="">Select</option>
              <option value="yes">Yes</option>
              <option value="no">No</option>
            </select>
            {errors.localInfo && (
              <div className="invalid-feedback">{errors.localInfo}</div>
            )}
          </div>
        </>
      );
    } else {
      return null;
    }
  };

  return (
    <div>
      <GoBackButton />
      <div className="row">
        <div className="col-md-6">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <h1>Planning</h1>
                <p>
                  Start planning ahead with our best guided procedure! We will
                  make sure to give you the best and hassle-free experience.
                </p>
              </div>
            </div>
          </div>
        </div>
        <div className="col-md-6">
          <div className="outer">
            <div className="middle">
              <div className="inner">
                <Image
                  src={planImg}
                  alt="plan"
                  id="animateimg"
                  placeholder="blur"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
      {analysis.length > 0 ? (
        <center>
          <h3 className="mt-3">Thanks For Completing Our Questions.</h3>
          <h5>Your Analysis Report Is Ready.</h5>
          <Link
            href={`/dashboard/planning/analysis?iId=${iId}`}
            className="btn btn-info rounded shadow-lg fw-bold"
          >
            Click Here To Visit
          </Link>
        </center>
      ) : (
        <div className="row">
          <h3 className="text-center mt-3">
            Let's Start With Some Questions For Best Analysis.
          </h3>
          <h5 className="text-center mb-3">
            (Fear Not! It Will Be Finished Within 2 Minutes).
          </h5>
          <form className="row" onSubmit={handleSubmit}>
            {renderStep()}
            <center>
              {step > 1 && (
                <button
                  type="button"
                  className="col-md-4 me-2 mb-2 btn btn-warning"
                  onClick={handleBack}
                >
                  Back
                </button>
              )}
              {step < 2 ? (
                <button
                  type="button"
                  className="col-md-4 me-2 mb-2 btn btn-success"
                  onClick={handleNext}
                >
                  Next
                </button>
              ) : (
                <button
                  type="submit"
                  className="col-md-4 me-2 mb-2 btn btn-success"
                  disabled={addingUp}
                >
                  {addingUp ? "Saving..." : "Save and Continue"}
                </button>
              )}
            </center>
          </form>
        </div>
      )}
    </div>
  );
};

export default Planning;
