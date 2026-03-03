import { useState } from "react";
import CheckoutForm from "./components/CheckoutForm";

function App() {
  const [darkMode, setDarkMode] = useState(false);

  return (
    <div className={darkMode ? "dark" : ""}>
      <div className="min-h-screen flex items-center justify-center bg-gray-100 dark:bg-gray-900 transition-colors duration-300 relative">
        
        <button
          onClick={() => setDarkMode(!darkMode)}
          className="absolute top-6 right-6 px-4 py-2 rounded-lg bg-black text-white dark:bg-white dark:text-black transition"
        >
          {darkMode ? "Light Mode" : "Dark Mode"}
        </button>

        <CheckoutForm />
      </div>
    </div>
  );
}

export default App;