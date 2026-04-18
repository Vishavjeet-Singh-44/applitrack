import { db } from "../firebase";
import {
  collection,
  getDocs,
  addDoc,
  updateDoc,
  deleteDoc,
  doc,
  query,
  orderBy,
} from "firebase/firestore";

export const addApplication = async (userId, application) => {
  return await addDoc(collection(db, "users", userId, "applications"), {
    ...application,
    createdAt: new Date(),
  });
};

export const getApplications = async (userId) => {
  const q = query(
    collection(db, "users", userId, "applications"),
    orderBy("createdAt", "desc"),
  );
  const querySnapshot = await getDocs(q);
  return querySnapshot.docs.map((doc) => ({ id: doc.id, ...doc.data() }));
};

export const updateApplicationStatus = async (userId, appId, newStatus) => {
  await updateDoc(doc(db, "users", userId, "applications", appId), {
    status: newStatus,
  });
};

export const deleteApplication = async (userId, appId) => {
  await deleteDoc(doc(db, "users", userId, "applications", appId));
};
