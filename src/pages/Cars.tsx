import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonCard,
  IonCardHeader,
  IonCardTitle,
  IonCardSubtitle,
  IonCardContent,
  IonButton,
  IonImg,
  IonBadge,
  IonAlert,
} from "@ionic/react";
import { useEffect, useState } from "react";
import { getCars, rentCar, Car } from "../services/firestoreService";

const Cars: React.FC = () => {
  const [cars, setCars] = useState<Car[]>([]);
  const [selectedCar, setSelectedCar] = useState<Car | null>(null);

  const loadCars = async () => {
    const data = await getCars();
    setCars(data);
  };

  useEffect(() => {
    loadCars();
  }, []);

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Araçlar</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        {cars.map((car) => (
          <IonCard key={car.id}>
            <IonImg src={car.imageUrl} />

            <IonCardHeader>
              <IonCardTitle>
                {car.brand} {car.model}
              </IonCardTitle>
              <IonCardSubtitle>{car.year}</IonCardSubtitle>
            </IonCardHeader>

            <IonCardContent>
              <p>
                Günlük Ücret: <strong>{car.pricePerDay} ₺</strong>
              </p>

              {car.available ? (
                <IonButton
                  expand="block"
                  onClick={() => setSelectedCar(car)}
                >
                  Kirala
                </IonButton>
              ) : (
                <IonBadge color="danger">Kiralandı</IonBadge>
              )}
            </IonCardContent>
          </IonCard>
        ))}

        {/* KİRALAMA ONAYI */}
        <IonAlert
          isOpen={!!selectedCar}
          header="Araç Kiralama"
          message={`${selectedCar?.brand} ${selectedCar?.model} kiralansın mı?`}
          buttons={[
            {
              text: "İptal",
              role: "cancel",
              handler: () => setSelectedCar(null),
            },
            {
              text: "Evet, Kirala",
              handler: async () => {
                if (selectedCar?.id) {
                  await rentCar(selectedCar.id);
                  setSelectedCar(null);
                  loadCars(); // UI refresh
                }
              },
            },
          ]}
        />
      </IonContent>
    </IonPage>
  );
};

export default Cars;
