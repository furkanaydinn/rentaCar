import {
  IonPage,
  IonContent,
  IonInput,
  IonButton,
  IonItem,
  IonLabel,
  IonHeader,
  IonToolbar,
  IonTitle,
} from "@ionic/react";
import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase/firebaseConfig";
import { useHistory } from "react-router";

const SignIn: React.FC = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const history = useHistory();

  const handleSignIn = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);
      history.push("/home");
    } catch (error: any) {
      alert(error.message);
    }
  };

  return (
    <IonPage>
      <IonHeader>
        <IonToolbar>
          <IonTitle>Giriş Yap</IonTitle>
        </IonToolbar>
      </IonHeader>

      <IonContent className="ion-padding">
        <IonItem>
          <IonLabel position="stacked">Email</IonLabel>
          <IonInput onIonChange={(e) => setEmail(e.detail.value!)} />
        </IonItem>

        <IonItem>
          <IonLabel position="stacked">Şifre</IonLabel>
          <IonInput type="password" onIonChange={(e) => setPassword(e.detail.value!)} />
        </IonItem>

        <IonButton expand="block" onClick={handleSignIn}>
          Giriş Yap
        </IonButton>

        <IonButton
          fill="clear"
          expand="block"
          routerLink="/signup"
        >
          Hesabın yok mu? Kayıt ol
        </IonButton>
      </IonContent>
    </IonPage>
  );
};

export default SignIn;
