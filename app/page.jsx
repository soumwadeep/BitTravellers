import Image from "next/image";
import Link from "next/link";
import seven from "@/img/seven.webp";

const Home = () => {
  return (
    <div className="text-center">
      <h1 className="heading">Plan. Book. Travel. Repeat.</h1>
      <h4>
        Craft, customize, and enhance your travel plans with our free AI trip
        planner, perfect for vacations, work trips, and daily explorations.
      </h4>
      <Image
        src={seven}
        alt="seven wonders"
        className="hero-img shadow-lg rounded"
        placeholder="blur"
        id="animateimg"
      />
      <br />
      <Link
        className="btn btn-success btn-lg shadow-lg fw-semibold text-center mt-2 sticky-bottom"
        href="/ai-planner"
      >
        Create Your New Trip Now
      </Link>
    </div>
  );
};

export default Home;
