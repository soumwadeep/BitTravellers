"use client";
import Image from "next/image";
import Link from "next/link";
import logo from "@/img/logo.webp";
import gLogo from "@/img/glogo.webp";
import { useEffect, useState } from "react";

import {
  signInWithPopup,
  signInWithRedirect,
  GoogleAuthProvider,
  onAuthStateChanged,
} from "firebase/auth";
import { auth } from "@/components/FirebaseConfig";
import Swal from "sweetalert2";
import { logOutUser } from "./FirebaseFunctions";
import { usePathname } from "next/navigation";

const Navbar = () => {
  const pathname = usePathname();
  const [signInState, setSignInState] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhoto, setUserPhoto] = useState("");
  const [scrolled, setScrolled] = useState(false);
  const [isSigningIn, setIsSigningIn] = useState(false);

  const fetchUserSession = () => {
    return onAuthStateChanged(auth, (user) => {
      if (user) {
        const name = user?.displayName || "";
        const email = user?.email || "";
        const photo = user?.photoURL || "";
        setUserName(name);
        setUserEmail(email);
        setUserPhoto(photo);
        setSignInState(true);
        // This also runs when Google sends the user back after a redirect.
        // Keeping this here means popup and redirect sign-ins behave the same.
        localStorage.setItem("Session", "Signed In");
        localStorage.setItem("UserName", name);
        localStorage.setItem("UserEmail", email);
        localStorage.setItem("UserPhoto", photo);
      } else if (!user && pathname.includes("dashboard")) {
        localStorage.removeItem("Session");
        localStorage.removeItem("UserName");
        localStorage.removeItem("UserEmail");
        localStorage.removeItem("UserPhoto");
        window.location.replace("/");
      } else {
        console.log("User Not Signed In!");
        localStorage.removeItem("Session");
        localStorage.removeItem("UserName");
        localStorage.removeItem("UserEmail");
        localStorage.removeItem("UserPhoto");
      }
    });
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    if (isSigningIn) return;

    setIsSigningIn(true);
    const provider = new GoogleAuthProvider();
    provider.setCustomParameters({ prompt: "select_account" });

    try {
      // OAuth popups are not supported in installed PWAs and can also be
      // blocked by browser privacy settings. Redirects work in both cases.
      const isStandalonePwa = window.matchMedia(
        "(display-mode: standalone)"
      ).matches;

      if (isStandalonePwa) {
        await signInWithRedirect(auth, provider);
        return;
      }

      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      setUserName(user?.displayName || "");
      setUserPhoto(user?.photoURL || "");
      setUserEmail(user?.email || "");
      setSignInState(true);
      localStorage.setItem("Session", "Signed In");
      localStorage.setItem("UserName", user?.displayName || "");
      localStorage.setItem("UserEmail", user?.email || "");
      localStorage.setItem("UserPhoto", user?.photoURL || "");
    } catch (error) {
      if (error.code === "auth/popup-blocked") {
        try {
          await signInWithRedirect(auth, provider);
          return;
        } catch (redirectError) {
          Swal.fire(
            "Sign In Failed!",
            redirectError.message || "Unable to start Google sign-in.",
            "error"
          );
        }
      } else {
        Swal.fire(
          "Sign In Failed!",
          error.message || "Unable to sign in with Google.",
          "error"
        );
      }
    } finally {
      setIsSigningIn(false);
    }
  };

  const handleSignOut = async () => {
    const result = await Swal.fire({
      title: "Log Out?",
      text: "Are You Sure You Want To Log Out?",
      icon: "warning",
      showCancelButton: true,
      confirmButtonColor: "#3085d6",
      cancelButtonColor: "#d33",
      confirmButtonText: "Yes, Log Me Out!",
    });

    if (result.isConfirmed) {
      const status = await logOutUser();
      if (status.error) {
        Swal.fire("Failed To Log Out!", "Please Try Again...", "error");
      } else {
        window.location.replace("/");
      }
    }
  };

  useEffect(() => {
    const unsubscribe = fetchUserSession();

    const handleScroll = () => {
      if (window.scrollY > 15) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      unsubscribe();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <center>
      <ul
        className={`nav nav-pills nav-fill fixed-top navmenu ${
          scrolled ? "scrolled" : ""
        }`}
      >
        <li className="nav-item">
          <Link className="fs-4 company-name" href="/">
            <Image
              src={logo}
              className="logo"
              href="/"
              alt="logo"
              placeholder="blur"
            />{" "}
            Bit Travellers
          </Link>
        </li>
        &nbsp;
        {signInState === true ? (
          <>
            <li className="nav-item dropdown">
              <span
                className="dropdown-toggle"
                data-bs-toggle="dropdown"
                href="#"
                role="button"
                aria-expanded="false"
              >
                <Image
                  src={userPhoto}
                  alt={userName}
                  className="profile-photo"
                  width={500}
                  height={500}
                />
              </span>
              <ul className="dropdown-menu">
                <li>
                  <span className="dropdown-item">Hi {userName}</span>
                </li>
                <li>
                  <hr className="dropdown-divider" />
                </li>
                <li>
                  <Link className="dropdown-item" href="/dashboard">
                    <i className="bi bi-laptop"></i> Dashboard
                  </Link>
                  <Link className="dropdown-item" href="/ai-planner">
                    <i className="bi bi-luggage"></i> Plan A Trip
                  </Link>
                </li>
                <li>
                  <button
                    className="dropdown-item text-danger"
                    href="#"
                    onClick={handleSignOut}
                  >
                    <i className="bi bi-box-arrow-right"></i> Sign Out
                  </button>
                </li>
              </ul>
            </li>
          </>
        ) : (
          <li className="nav-item">
            <button
              className="btn btn-outline-success"
              onClick={handleSignIn}
              disabled={isSigningIn}
            >
              <Image src={gLogo} className="gLogo" alt="Google Logo" />{" "}
              {isSigningIn ? "Signing In..." : "Sign In"}
            </button>
          </li>
        )}
      </ul>
      <style jsx>{`
        .scrolled {
          background-color: #f2f8f5;
        }
      `}</style>
    </center>
  );
};

export default Navbar;
