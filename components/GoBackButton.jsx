"use client";
import { useRouter } from "next/navigation";
const GoBackButton = () => {
  const router = useRouter();

  return (
    <button
      className="backbtn btn btn-danger shadow-sm mb-2 btn-lg"
      onClick={() => router.back()}
    >
      <i className="bi bi-arrow-left-circle-fill"></i>
    </button>
  );
};

export default GoBackButton;
