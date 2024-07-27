"use client";

import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDoc,
  serverTimestamp,
  updateDoc,
  getDocs,
} from "firebase/firestore";
import { auth, db, dbName, storage } from "./FirebaseConfig";
import { onAuthStateChanged, signOut } from "firebase/auth";
import { deleteObject, ref } from "firebase/storage";

// Get All Itineries
export const getAllItineraries = async () => {
  try {
    const q = collection(db, dbName, "Itineraries");
    const querySnapshot = await getDocs(q);
    const itineraryResponses = [];
    querySnapshot.forEach((doc) => {
      itineraryResponses.push({
        id: doc.id,
        ...doc.data(),
      });
    });
    return { data: itineraryResponses };
  } catch (e) {
    console.error("Error Getting All Itinerary Responses", e);
    return { error: e.message };
  }
};

// Save Itinerary
export const saveItinerary = async (
  userName,
  userEmail,
  userPhoto,
  destination,
  boardingCity,
  startDate,
  returnDate,
  budget,
  itinerary
) => {
  try {
    const contactRef = await addDoc(collection(db, "Itineraries"), {
      UserName: userName,
      UserEmail: userEmail,
      UserPhoto: userPhoto,
      Destination: destination,
      BoardingCity: boardingCity,
      StartDate: startDate,
      ReturnDate: returnDate,
      Budget: budget,
      Itinerary: itinerary,
      CreatedAt: serverTimestamp(),
    });
    // console.log("Document written with ID: ", contactRef.id);
    return { data: contactRef.id };
  } catch (e) {
    console.log("Sending Itineraries Failed!", e);
    return { error: e.message };
  }
};

// Get Itinerary By Its Id
export const getItineraryById = async (iId) => {
  try {
    const institutionRef = doc(db, "Institutions", iId);
    const institutionSnap = await getDoc(institutionRef);
    if (institutionSnap.exists()) {
      // console.log("Document data:", docSnap.data());
    } else {
      console.log("No Such Institute Found!");
    }
    return { data: institutionSnap.data() };
  } catch (e) {
    console.error("Error Getting Required Institute", e);
    return { error: e.message };
  }
};

// Delete Itinerary
export const deleteItinerary = async (noteId) => {
  try {
    const docRef = doc(db, dbName, "Notes", "NoteDatas", noteId);
    await deleteDoc(docRef);
    return { data: "Deleted Successfully" };
  } catch (e) {
    console.error("Error Getting Required Note", e);
    return { error: e.message };
  }
};

// Edit Itinerary
export const editItinerary = async (reason, msg, userEmail, aId) => {
  try {
    const categoryRef = doc(
      db,
      dbName,
      "ClassAnnouncements",
      "ClassAnnouncementDatas",
      aId
    );
    await updateDoc(categoryRef, {
      Reason: reason,
      Announcement: msg,
      UpdatedBy: userEmail,
      UpdatedAt: serverTimestamp(),
    });
    // console.log("Document written with ID: ", docRef.id);
    return { data: `Class Announcement Updated Successfully!` };
  } catch (e) {
    console.log("Error Updating Class Announcement", e);
    return { error: e.message };
  }
};

// Get Logged In User Data
export const getLoggedInUserData = () => {
  return new Promise((resolve, reject) => {
    try {
      onAuthStateChanged(auth, (user) => {
        if (user) {
          resolve({ data: user });
        } else {
          reject({ error: "User Not Logged In!" });
        }
      });
    } catch (e) {
      console.error("Error getting user data", e);
      reject({ error: e.message });
    }
  });
};

// Logout User
export const logOutUser = async () => {
  try {
    await signOut(auth);
    localStorage.removeItem("Session");
    localStorage.removeItem("UserName");
    localStorage.removeItem("UserEmail");
    localStorage.removeItem("UserPhoto");
    return { data: "Logout Successful" };
  } catch (error) {
    return { error: error.message };
  }
};
