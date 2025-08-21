import { register } from "register-service-worker";

register(`${process.env.SERVICE_WORKER_FILE}`, {
  ready() {
    console.log("✅ Service Worker está activo y listo para Web Push.");
  },
  registered() {
    console.log("✅ Service Worker registrado exitosamente!");
  },
  cached() {
    console.log("⚡ PWA almacenado en caché para uso sin conexión.");
  },
  updatefound() {
    console.log("🔄 Nuevo Service Worker encontró. Actualizando...");
  },
  updated() {
    console.log("🔄 Nuevo contenido disponible, actualiza la página.");
    window.location.reload(true);
  },
  offline() {
    console.log("⚠️ Sin conexión a Internet. La aplicación se ejecuta sin conexión.");
  },
  error(error) {
    console.error("❌ Error en Service Worker:", error);
  },
});
