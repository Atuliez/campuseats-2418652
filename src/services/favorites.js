// src/services/favourites.js
import {
  arrayRemove,
  arrayUnion,
  doc,
  onSnapshot,
  setDoc,
} from "firebase/firestore";
import { db } from "../firebase.js";

export function subscribeToFavourites(uid, onData, onError) {
  const ref = doc(db, "favourites", uid);

  return onSnapshot(
    ref,
    (snapshot) =>
      onData(snapshot.exists() ? (snapshot.data().items ?? []) : []),
    onError,
  );
}

export function addFavourite(uid, itemId) {
  return setDoc(
    doc(db, "favourites", uid),
    { items: arrayUnion(itemId) },
    { merge: true },
  );
}

export function removeFavourite(uid, itemId) {
  return setDoc(
    doc(db, "favourites", uid),
    { items: arrayRemove(itemId) },
    { merge: true },
  );
}
