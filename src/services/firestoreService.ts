import { collection, getDocs, addDoc, doc, updateDoc, deleteDoc } from "firebase/firestore";
import { db } from "../firebase/firebaseConfig";

export interface Car {
  id?: string;
  brand: string;
  model: string;
  year: number;
  pricePerDay: number;
  imageUrl: string;
  available: boolean;
}

const carsCollection = collection(db, "cars");

//READ
export const getCars = async (): Promise<Car[]> => {
  const snapshot = await getDocs(carsCollection);
  return snapshot.docs.map((doc) => ({
    id: doc.id,
    ...doc.data(),
  })) as Car[];
};

// CREATE
export const addCar = async (car: Car) => {
  await addDoc(carsCollection, car);
};

export const rentCar = async (carId: string) => {
  const carRef = doc(db, "cars", carId);
  await updateDoc(carRef, {
    available: false,
  });
};

// UPDATE (GENEL)
export const updateCar = async (id: string, data: Partial<Car>) => {
  const ref = doc(db, "cars", id);
  await updateDoc(ref, data);
};

// DELETE
export const deleteCar = async (id: string) => {
  const ref = doc(db, "cars", id);
  await deleteDoc(ref);
};
