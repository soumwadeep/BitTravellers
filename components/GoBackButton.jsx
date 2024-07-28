"use client";
import { useRouter } from "next/navigation";
const GoBackButton = () => {
  const router = useRouter();

  return (
    <button
      className="btn btn-danger shadow-lg backbtn mt-5"
      onClick={() => router.back()}
    >
      <i className="bi bi-arrow-left-circle-fill"></i>
    </button>
  );
};

export default GoBackButton;
