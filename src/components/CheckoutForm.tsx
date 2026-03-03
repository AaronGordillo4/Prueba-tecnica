import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

interface CardData {
  cardNumber: string;
  expiry: string;
  cvc: string;
  name: string;
}

type TransactionStatus = "idle" | "loading" | "success" | "error";

const detectCardType = (number: string): string => {
  const cleaned = number.replace(/\s/g, "");
  if (cleaned.startsWith("4")) return "Visa";
  if (cleaned.startsWith("5")) return "Mastercard";
  return "";
};

const isExpiryValid = (expiry: string): boolean => {
  if (!/^\d{2}\/\d{2}$/.test(expiry)) return false;

  const [month, year] = expiry.split("/");
  const monthNum = parseInt(month);
  const yearNum = parseInt("20" + year);

  if (monthNum < 1 || monthNum > 12) return false;

  const now = new Date();
  const expiryDate = new Date(yearNum, monthNum);

  return expiryDate > now;
};

export default function CheckoutForm() {
  const [cardData, setCardData] = useState<CardData>({
    cardNumber: "",
    expiry: "",
    cvc: "",
    name: "",
  });

  const [status, setStatus] = useState<TransactionStatus>("idle");


  useEffect(() => {
  const savedName = localStorage.getItem("cardName");

  if (savedName) {
    setCardData({
      cardNumber: "",
      expiry: "",
      cvc: "",
      name: savedName,
    });
  }
}, []);

  useEffect(() => {
    localStorage.setItem("cardName", cardData.name);
  }, [cardData.name]);

  const cardType = detectCardType(cardData.cardNumber);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const { name, value } = e.target;

    if (status !== "idle") setStatus("idle");

    if (name === "cardNumber") {
      const cleaned = value.replace(/\D/g, "").slice(0, 16);
      const formatted = cleaned.replace(/(.{4})/g, "$1 ").trim();
      setCardData({ ...cardData, cardNumber: formatted });
      return;
    }

    if (name === "expiry") {
      const cleaned = value.replace(/\D/g, "").slice(0, 4);
      const formatted =
        cleaned.length > 2
          ? `${cleaned.slice(0, 2)}/${cleaned.slice(2)}`
          : cleaned;
      setCardData({ ...cardData, expiry: formatted });
      return;
    }

    if (name === "cvc") {
      const cleaned = value.replace(/\D/g, "").slice(0, 4);
      setCardData({ ...cardData, cvc: cleaned });
      return;
    }

    setCardData({ ...cardData, [name]: value });
  };

  const isFormValid =
    cardData.name.trim() !== "" &&
    cardData.cardNumber.replace(/\s/g, "").length === 16 &&
    isExpiryValid(cardData.expiry) &&
    cardData.cvc.length >= 3;

  const handlePayment = () => {
    if (!isFormValid) return;

    setStatus("loading");

    setTimeout(() => {
      const success = Math.random() > 0.5;
      setStatus(success ? "success" : "error");
    }, 2000);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.4 }}
      className="bg-white dark:bg-gray-800 p-8 rounded-2xl shadow-lg w-full max-w-md transition-colors duration-300"
    >
      <h2 className="text-2xl font-semibold mb-6 text-center text-gray-900 dark:text-white">
        Prueba Tecnica
      </h2>

      <div className="space-y-4">
        <input
          type="text"
          name="name"
          placeholder="Nombre del titular"
          value={cardData.name}
          onChange={handleChange}
          className="w-full border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
        />

        <div className="relative">
          <input
            type="text"
            name="cardNumber"
            placeholder="Número de tarjeta"
            value={cardData.cardNumber}
            onChange={handleChange}
            className="w-full border p-3 rounded-lg pr-20 dark:bg-gray-700 dark:text-white"
          />
          {cardType && (
            <span className="absolute right-3 top-1/2 -translate-y-1/2 text-sm font-semibold text-gray-600 dark:text-gray-300">
              {cardType}
            </span>
          )}
        </div>

        <div className="flex gap-4">
          <input
            type="text"
            name="expiry"
            placeholder="MM/AA"
            value={cardData.expiry}
            onChange={handleChange}
            className="w-1/2 border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
          />
          <input
            type="text"
            name="cvc"
            placeholder="CVC"
            value={cardData.cvc}
            onChange={handleChange}
            className="w-1/2 border p-3 rounded-lg dark:bg-gray-700 dark:text-white"
          />
        </div>

        <button
          onClick={handlePayment}
          disabled={!isFormValid || status === "loading"}
          className={`w-full py-3 rounded-lg transition ${
            isFormValid
              ? "bg-black text-white hover:bg-gray-800 dark:bg-white dark:text-black"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          {status === "loading" ? "Procesando..." : "Pagar"}
        </button>

        <AnimatePresence>
          {status === "success" && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-green-600 text-center font-semibold"
            >
              Pago exitoso 🎉
            </motion.p>
          )}

          {status === "error" && (
            <motion.p
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-red-600 text-center font-semibold"
            >
              Error en la transacción. Intenta nuevamente.
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </motion.div>
  );
}