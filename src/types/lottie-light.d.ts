// Fallback de tipos para o build "light" do lottie-web (usado só se o pacote não trouxer o seu).
declare module "lottie-web/build/player/lottie_light" {
  import lottie from "lottie-web";
  export default lottie;
}
