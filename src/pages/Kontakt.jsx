import React, { useState, useEffect } from "react";

const SITE_KEY = "6LeFKb4rAAAAAMDPA5Xw-i0CkSdpi69ZDnIPSdVQ";

const Kontakt = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    number: "",
    text: "",
  });

  const [captchaRendered, setCaptchaRendered] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      if (window.grecaptcha && !captchaRendered) {
        window.grecaptcha.render("recaptcha-container", {
          sitekey: SITE_KEY,
        });
        setCaptchaRendered(true);
        clearInterval(interval);
      }
    }, 300);

    return () => clearInterval(interval);
  }, [captchaRendered]);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!window.grecaptcha) {
      alert("reCAPTCHA nie została załadowana");
      return;
    }

    const recaptchaToken = window.grecaptcha.getResponse();

    if (!recaptchaToken) {
      alert("Potwierdź reCAPTCHA");
      return;
    }

    const data = new FormData();
    data.append("name", formData.name);
    data.append("email", formData.email);
    data.append("subject", formData.subject);
    data.append("number", formData.number);
    data.append("text", formData.text);
    data.append("g-recaptcha-response", recaptchaToken);
    data.append("send", "1");

    try {
      const response = await fetch(
        "https://sklep.hurtowniarochu.pl/send-email.php",
        {
          method: "POST",
          body: data,
        }
      );

      const result = await response.text();
      console.log(result);

      alert("Dziękujemy! Wiadomość została wysłana.");
      setFormData({
        name: "",
        email: "",
        subject: "",
        number: "",
        text: "",
      });
      window.grecaptcha.reset();
    } catch (error) {
      console.error(error);
      alert("Wystąpił błąd podczas wysyłania formularza.");
    }
  };

  return (
    <section id="kontakt" className="bg-gray-50 py-16 px-4">
      <div className="max-w-6xl mx-auto text-center">
        <span className="block text-sm font-semibold text-blue-600 mb-2">
          ROCHU
        </span>

        <h2 className="text-3xl md:text-4xl font-semibold text-black mb-12">
          Dane kontaktowe
        </h2>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">🏠</div>
            <h3 className="text-lg font-semibold mb-2">Adres</h3>
            <p className="text-gray-600 text-sm">
              Opole, Wrocławska 107
              <br />
              dojazd od ulicy cmentarnej
            </p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">📞</div>
            <h3 className="text-lg font-semibold mb-2">
              Numer kontaktowy
            </h3>
            <p className="text-gray-600 text-sm">77 474 20 10</p>
          </div>

          <div className="bg-white rounded-lg shadow-md p-6">
            <div className="text-3xl mb-4">⏰</div>
            <h3 className="text-lg font-semibold mb-2">
              Godziny otwarcia
            </h3>
            <p className="text-gray-600 text-sm">
              Pon – Pt
              <br />
              8:00 – 16:00
            </p>
          </div>
        </div>
      </div>

      <div className="bg-gray-50 py-16 px-4">
        <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-2 gap-10">
          {/* Formularz */}
          <div>
            <h2 className="text-2xl font-semibold mb-6">
              Formularz kontaktowy
            </h2>

            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Imię"
                  value={formData.name}
                  onChange={handleChange}
                  className="border rounded-lg p-3"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Adres e-mail"
                  value={formData.email}
                  onChange={handleChange}
                  className="border rounded-lg p-3"
                  required
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="subject"
                  placeholder="Temat"
                  value={formData.subject}
                  onChange={handleChange}
                  className="border rounded-lg p-3"
                />
                <input
                  type="tel"
                  name="number"
                  placeholder="Telefon"
                  value={formData.number}
                  onChange={handleChange}
                  className="border rounded-lg p-3"
                />
              </div>

              <textarea
                name="text"
                rows="6"
                placeholder="Wiadomość"
                value={formData.text}
                onChange={handleChange}
                className="border rounded-lg p-3 w-full"
                required
              />

              <div id="recaptcha-container"></div>

              <button
                type="submit"
                className="bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-700 transition"
              >
                Wyślij
              </button>
            </form>
          </div>

          {/* Mapa */}
          <div className="w-full h-[400px] rounded-lg overflow-hidden shadow-md">
            <iframe
              title="Mapa dojazdu"
              src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2528.2899217216595!2d17.885798076112028!3d50.677443270994445!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x4710528acdf65b17%3A0x7fb5e19e0df47318!2sRochu!5e0!3m2!1sen!2spl!4v1754981304182!5m2!1sen!2spl"
              className="w-full h-full border-0"
              loading="lazy"
            />
          </div>
        </div>
      </div>

      {/* ==================== DANE DO PRZELEWU ==================== */}
      <div className="bg-gray-50 py-16 px-4 ">
        <div className="max-w-3xl mx-auto text-center">
          <h2 className="text-2xl font-semibold mb-6">
            Dane do przelewu
          </h2>

          <p className="text-gray-700 mb-4">
            PRZEDSIĘBIORSTWO WIELOBRANŻOWE „ROCHU”<br />
            SPÓŁKA Z OGRANICZONĄ ODPOWIEDZIALNOŚCIĄ
          </p>

          <p className="text-gray-700 mb-2">
            <strong>Numer konta:</strong>
          </p>

          <p className="text-lg font-mono bg-gray-100 inline-block px-6 py-3 rounded">
            29&nbsp;1020&nbsp;3668&nbsp;0000&nbsp;5402&nbsp;0437&nbsp;9384
          </p>

          <p className="text-gray-600 mt-4 text-sm">
            W tytule przelewu prosimy wpisać numer zamówienia.
          </p>
        </div>
      </div>
    </section>
  );
};

export default Kontakt;
