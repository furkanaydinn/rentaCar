import {
  IonPage,
  IonContent,
  IonHeader,
  IonToolbar,
  IonTitle,
  IonButton,
} from "@ionic/react";
import { signOut } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";

const Home: React.FC = () => {
  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Anasayfa</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <h2>Hoş geldin</h2>

        <IonButton
          expand="block"
          color="danger"
          onClick={() => signOut(auth)}
        >
          Çıkış Yap
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default Home;
