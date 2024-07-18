"use client";

// import Image from "next/image";
// import notfoundimg from "@/img/notfound.webp";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
export default function NotFound() {
  useEffect(() => {
    document.title = "Page Not Found| Bridge To Genius";
    document.description = "Page Doesn't Exists On Bridge To Genius.";
  }, []);
  const router = useRouter();
  return (
    <div className="row">
      <div className="col-sm">
        <div className="outer">
          <div className="middle">
            <div className="inner mt-5">
              <h2>Page Not Found</h2>
              <p>We Were Unable To Find Requested Page.</p>
              <button className="btn btn-info" onClick={() => router.back()}>
                Return Back
              </button>
            </div>
          </div>
        </div>
      </div>
      <div className="col-sm">
        <div className="outer">
          <div className="middle">
            <div className="inner">
              {/* <Image
                src={notfoundimg}
                alt="not-found"
                placeholder="blur"
                priority
                id="animateimg"
              /> */}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
