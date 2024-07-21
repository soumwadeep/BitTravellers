"use client";
import Image from "next/image";
import Link from "next/link";
import logo from "@/img/logo.webp";
import gLogo from "@/img/glogo.webp";
import { useEffect, useState } from "react";

import {
  signInWithPopup,
  GoogleAuthProvider,
  onAuthStateChanged,
  signOut,
} from "firebase/auth";
import { auth } from "@/components/FirebaseConfig";
import Swal from "sweetalert2";

const Navbar = () => {
  const [signInState, setSignInState] = useState(false);
  const [userName, setUserName] = useState("");
  const [userEmail, setUserEmail] = useState("");
  const [userPhoto, setUserPhoto] = useState("");

  const fetchUserSession = async () => {
    onAuthStateChanged(auth, (user) => {
      if (user) {
        // console.log(user);
        setUserName(user?.displayName);
        setUserEmail(user?.email);
        setUserPhoto(user?.photoURL);
        setSignInState(true);
      } else {
        console.log("User Not Signed In!");
      }
    });
  };

  const handleSignIn = async (e) => {
    e.preventDefault();
    const provider = new GoogleAuthProvider();
    signInWithPopup(auth, provider)
      .then((result) => {
        // This gives you a Google Access Token. You can use it to access the Google API.
        const credential = GoogleAuthProvider.credentialFromResult(result);
        const token = credential.accessToken;
        // The signed-in user info.
        const user = result.user;
        setUserName(user?.displayName);
        setUserPhoto(user?.photoURL);
        setUserEmail(user?.email);
        setSignInState(true);
      })
      .catch((error) => {
        const errorMessage = error.message;
        Swal.fire("Sign In Failed!", `${errorMessage}`, "error");
      });
  };

  const handleSignOut = async () => {
    signOut(auth)
      .then(() => {
        Swal.fire(
          "You Have Been Signed Out!",
          "Login Again To Get Your Searches.",
          "success"
        );
        window.location.replace("/");
      })
      .catch((error) => {
        console.log("Sign Out Failed!", error);
      });
  };

  useEffect(() => {
    fetchUserSession();
  }, []);

  return (
    <center>
      <ul className="nav nav-pills nav-fill">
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
                    Dashboard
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
            <button className="btn btn-outline-success" onClick={handleSignIn}>
              <Image src={gLogo} className="gLogo" alt="Google Logo" /> Sign In
            </button>
          </li>
        )}
      </ul>
    </center>
  );
};

export default Navbar;
