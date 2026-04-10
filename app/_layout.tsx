//Importe de slot desde expo-router, el slot es el espacio desde donde se 
//Renderiza la pantalla activa
import { Slot } from "expo-router";

//Layout  raiz de la app va a envolver todas las rutas dentro de app/
export default function RootLayout(){
  return(
    <Slot/>
  )
}
