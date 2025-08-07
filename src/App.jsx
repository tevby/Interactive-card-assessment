import React from "react";
import { useState } from "react";
import CardFront from "./components/Card/CardFront";
import CardBack from "./components/Card/CardBack";
import CardForm from "./components/Form/CardForm";
import CompleteState from "./components/Complete/CompleteState";
import "./App.css";

function App() {
  const [card, setCard] = useState({
    name: "",
    number: "",
    expiry: "",
    cvc: "",
  });

  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    if (name === "number") {
      const formatted = value
        .replace(/\D/g, "")
        .replace(/(.{4})/g, "$1 ")
        .trim();
      setCard((prev) => ({ ...prev, [name]: formatted }));
    } else {
      setCard((prev) => ({ ...prev, [name]: value }));
    }

    setErrors((prev) => ({ ...prev, [name]: "" }));
  };

  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();

    const newErrors = {};
    if (!card.name.trim()) newErrors.name = "Name is required";
    if (!/^\d{4} \d{4} \d{4} \d{4}$/.test(card.number))
      newErrors.number = "Enter 16-digit number with spaces";
    if (!/^\d{2}\/\d{2}$/.test(card.expiry))
      newErrors.expiry = "Use MM/YY format";
    if (!/^\d{3}$/.test(card.cvc)) newErrors.cvc = "CVC must be 3 digits";

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
    } else {
      setSubmitted(true);
    }
  };

  const handleReset = () => {
    setCard({ name: "", number: "", expiry: "", cvc: "" });
    setErrors({});
    setSubmitted(false);
  };

  return (
    <>
      {/* <main className="min-h-screen bg-gradient-to-br from-purple-600 to-indigo-700 text-black flex flex-col md:flex-row items-center justify-center p-6 gap-8 font-sans">
        <section className="space-y-4">
          <CardFront
            name={card.name}
            number={card.number}
            expiry={card.expiry}
          />
          <CardBack cvc={card.cvc} />
        </section>

        <section className="w-full max-w-sm">
          {!submitted ? (
            <CardForm
              card={card}
              onChange={handleChange}
              onSubmit={handleSubmit}
              errors={errors}
            />
          ) : (
            <CompleteState onContinue={handleReset} />
          )}
        </section>
      </main> */}

      <main className="min-h-screen font-sans">
        <div className="flex flex-col md:flex-row min-h-screen w-full">
          {/* Left: Purple Gradient Section (1/3 width) */}
          <div className="w-full md:w-[50%]  bg-gradient-to-br from-purple-600 to-indigo-700 text-white flex items-center justify-center p-6">
            {/* card visuals go here later */}
            <section className="space-y-4">
              <CardFront
                name={card.name}
                number={card.number}
                expiry={card.expiry}
              />
              <CardBack cvc={card.cvc} />
            </section>
            {/* <div className="text-white text-lg font-bold">Card Side</div> */}
          </div>

          {/* Right: White Form Section (2/3 width) */}
          <div className="w-full md:w-2/3 bg-white flex items-center justify-center p-6">
            {/* form or complete state will render here */}
            <section className="w-full max-w-sm">
              {!submitted ? (
                <CardForm
                  card={card}
                  onChange={handleChange}
                  onSubmit={handleSubmit}
                  errors={errors}
                />
              ) : (
                <CompleteState onContinue={handleReset} />
              )}
            </section>
            {/* <div className="text-black text-lg font-bold">Form Side</div> */}
          </div>
        </div>
      </main>
    </>
  );
}

export default App;
