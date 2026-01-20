import {
  IonPage,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonContent,
  IonItem,
  IonLabel,
  IonInput,
  IonButton,
  IonList,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardContent,
  IonImg,
} from "@ionic/react";
import { useEffect, useState } from "react";
import { addCar, getCars, deleteCar, Car } from "../services/firestoreService";

const AdminCars: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [form, setForm] = useState<Car>({
    brand: "",
    model: "",
    year: 2024,
    pricePerDay: 0,
    imageUrl: "",
    available: true,
  });

  const loadCars = async () => {
    const data = await getCars();
    setCars(data);
  };

  const handleAddCar = async () => {
    await addCar(form);
    setForm({
      brand: "",
      model: "",
      year: 2024,
      pricePerDay: 0,
      imageUrl: "",
      available: true,
    });
    loadCars();
  };

  const handleDelete = async (id: string) => {
    await deleteCar(id);
    loadCars();
  };

  useEffect(() => {
    loadCars();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Admin - Araç Yönetimi</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">

        {/* ARAÇ EKLEME FORMU */}
        <IonList>
          <IonItem>
            <IonLabel position="stacked">Marka</IonLabel>
            <IonInput
              value={form.brand}
              onIonChange={(e) =>
                setForm({ ...form, brand: e.detail.value! })
              }
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Model</IonLabel>
            <IonInput
              value={form.model}
              onIonChange={(e) =>
                setForm({ ...form, model: e.detail.value! })
              }
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Yıl</IonLabel>
            <IonInput
              type="number"
              value={form.year}
              onIonChange={(e) =>
                setForm({ ...form, year: Number(e.detail.value) })
              }
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Günlük Ücret</IonLabel>
            <IonInput
              type="number"
              value={form.pricePerDay}
              onIonChange={(e) =>
                setForm({ ...form, pricePerDay: Number(e.detail.value) })
              }
            />
          </IonItem>

          <IonItem>
            <IonLabel position="stacked">Resim URL</IonLabel>
            <IonInput
              value={form.imageUrl}
              onIonChange={(e) =>
                setForm({ ...form, imageUrl: e.detail.value! })
              }
            />
          </IonItem>

          <IonButton expand="block" onClick={handleAddCar}>
            Araç Ekle
          </IonButton>
        </IonList>

        {/* MEVCUT ARAÇLAR */}
        {cars.map((car) => (
          <IonCard key={car.id}>
            <IonImg src={car.imageUrl} />
            <IonCardHeader>
              <IonCardTitle>
                {car.brand} {car.model}
              </IonCardTitle>
            </IonCardHeader>
            <IonCardContent>
              <IonButton
                color="danger"
                expand="block"
                onClick={() => handleDelete(car.id!)}
              >
                Sil
              </IonButton>
            </IonCardContent>
          </IonCard>
        ))}
      </IonContent>
    </IonPage>
  );
};

export default AdminCars;
