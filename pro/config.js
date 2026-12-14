// Configuración única de la web de pagos de Psiccostudio.
// Edita SOLO estos valores antes de subir la carpeta a GitHub Pages.
window.PSICCO_CONFIG = {
  // 1) Dirección de tu Cloudflare Worker (sin barra al final).
  //    Ejemplo inicial: "https://psiccostudio-pase.TU-USUARIO.workers.dev"
  //    Ejemplo con dominio propio: "https://api.psiccostudio.com"
  workerUrl: "https://psiccostudio-pase.psiccostudio.workers.dev",

  // 2) Datos de tu cuenta BBVA Provincial para recibir Pago Móvil.
  pagoMovil: {
    banco: "BBVA Provincial (0108)",
    telefono: "0412-7440414",
    documento: "V-30914436",
    titular: "José Valecillos",
  },

  // 3) Datos de tu cuenta de Binance Pay para recibir USDT (0% comisión).
  //    Solo se muestra el Binance Pay ID (no el correo, para evitar spam).
  binancePay: {
    payId: "955193013",
    titular: "José Valecillos",
  },

  // 4) Plan y contacto de soporte.
  precioUsd: 10,
  diasPlan: 30,
  correoSoporte: "psiccostudio@gmail.com",
  whatsappSoporte: "584127440414",
};
