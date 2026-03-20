import React, { useState } from "react";
import { createRoot } from "react-dom/client";

const root = createRoot(document.getElementById("root"));

const dayData = [
  {
    title: "Jeudi 2 avril 2026",
    subtitle: "Arrival night",
    emoji: "🌙",
    color: "linear-gradient(135deg, #ffd6e7, #ffe9c7)",
    budget: "≈ 12 CAD",
    image:
      "https://images.unsplash.com/photo-1517935706615-2717063c2225?auto=format&fit=crop&w=1200&q=80",
    address: "Downtown Toronto / logement",
    details: [
      "Arrivée à Toronto à 21h",
      "Check-in à ton hébergement",
      "Petit snack ou boisson pas loin si tu as encore l’énergie",
      "Petite promenade de nuit autour du quartier pour commencer à découvrir la ville",
    ],
  },
  {
    title: "Vendredi 3 avril 2026",
    subtitle: "Culture + incontournables + promenade",
    emoji: "🏛️",
    color: "linear-gradient(135deg, #cfe8ff, #dff7f2)",
    budget: "≈ 79 CAD",
    image:
      "https://images.unsplash.com/photo-1517090504586-fde19ea6066f?auto=format&fit=crop&w=1200&q=80",
    address: "100 Queens Park, Toronto, ON M5S 2C6",
    details: [
      "Matin : café chez Dineen Coffee Co. — 140 Yonge St, Toronto",
      "Promenade dans Downtown Toronto et Financial District",
      "Midi : St. Lawrence Market — 93 Front St E, Toronto",
      "Après-midi culture : Royal Ontario Museum — 100 Queens Park, Toronto",
      "Fin de journée : promenade dans Yorkville ou autour du campus de University of Toronto",
      "Soir : CN Tower — 290 Bremner Blvd, Toronto, à faire de nuit",
    ],
  },
  {
    title: "Samedi 4 avril 2026",
    subtitle: "Aquarium + culture + promenade",
    emoji: "🐠",
    color: "linear-gradient(135deg, #ffd9f5, #ffeccf)",
    budget: "≈ 97 CAD",
    image:
      "https://images.unsplash.com/photo-1516589178581-6cd7833ae3b2?auto=format&fit=crop&w=1200&q=80",
    address: "288 Bremner Blvd, Toronto, ON M5V 3L9",
    details: [
      "Matin : Vintage Cat Cafe — 540 Eglinton Ave W, Toronto",
      "Promenade dans un quartier sympa et rues résidentielles autour du café",
      "Début d’après-midi : Ripley’s Aquarium of Canada — 288 Bremner Blvd, Toronto",
      "Fin d’après-midi : Casa Loma — 1 Austin Terrace, Toronto",
      "Soir : balade culturelle et photos dans le Distillery District — 55 Mill St, Toronto",
    ],
  },
  {
    title: "Dimanche 5 avril 2026",
    subtitle: "Culture + incontournables + promenade + sushi",
    emoji: "⛴️",
    color: "linear-gradient(135deg, #fff0c9, #ffe0d6)",
    budget: "≈ 80 CAD",
    image:
      "https://images.unsplash.com/photo-1505764706515-aa95265c5abc?auto=format&fit=crop&w=1200&q=80",
    address: "Jack Layton Ferry Terminal, 9 Queens Quay W, Toronto, ON M5J 2H3",
    details: [
      "Matin : NEO Coffee Bar — 100 King St W, Toronto",
      "Promenade dans Harbourfront et le waterfront",
      "Ferry vers Toronto Islands (soirée)",
      "Vue de la skyline de nuit 🌆",
      "Dernier soir : sushi à volonté chez Sushi Legend — 175 Consumers Rd, Toronto",
    ],
  },
  {
    title: "Lundi 6 avril 2026",
    subtitle: "Last day",
    emoji: "🍹",
    color: "linear-gradient(135deg, #d9f0ff, #efe3ff)",
    budget: "≈ 0 CAD",
    image:
      "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?auto=format&fit=crop&w=1200&q=80",
    details: [
      "Matin : petit-déjeuner ou café tranquille",
      "Promenade dans un dernier quartier que tu as aimé ou dans Kensington Market / Queen Street West",
      "Derniers incontournables photos et temps libre",
      "Souvenir ou snack dans l’après-midi",
    ],
  },
];

const places = [
  {
    name: "CN Tower",
    address: "290 Bremner Blvd, Toronto, ON M5V 3L9",
    note: "À faire le soir",
  },
  {
    name: "Ripley’s Aquarium of Canada",
    address: "288 Bremner Blvd, Toronto, ON M5V 3L9",
    note: "Aquarium ajouté",
  },
  {
    name: "Jack Layton Ferry Terminal",
    address: "9 Queens Quay W, Toronto, ON M5J 2H3",
    note: "Ferry le soir sur un autre jour",
  },
  {
    name: "St. Lawrence Market",
    address: "93 Front St E, Toronto, ON M5E 1C3",
    note: "Food market",
  },
  {
    name: "Distillery District",
    address: "55 Mill St, Toronto, ON M5A 3C4",
    note: "Quartier canon pour la promenade",
  },
  {
    name: "Casa Loma",
    address: "1 Austin Terrace, Toronto, ON M5R 1X8",
    note: "Château + culture",
  },
  {
    name: "Royal Ontario Museum",
    address: "100 Queens Park, Toronto, ON M5S 2C6",
    note: "Musée incontournable",
  },
  {
    name: "Vintage Cat Cafe",
    address: "540 Eglinton Ave W, Toronto, ON M5N 1B4",
    note: "Café avec chats",
  },
  {
    name: "Dineen Coffee Co.",
    address: "140 Yonge St, Toronto, ON M5C 1X6",
    note: "Café downtown",
  },
  {
    name: "NEO Coffee Bar",
    address: "100 King St W, Toronto, ON M5X 1A9",
    note: "Adresse indicative",
  },
  {
    name: "Sushi Legend",
    address: "175 Consumers Rd, Toronto, ON M2J 4R4",
    note: "Sushi à volonté pour le dernier soir",
  },
];

function DayCard({ day, isOpen, onClick }) {
  return React.createElement(
    "div",
    {
      style: {
        background: "white",
        borderRadius: "24px",
        boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
        overflow: "hidden",
        cursor: "pointer",
        transition: "0.2s ease",
        marginBottom: "20px",
      },
    },
    React.createElement(
      "div",
      {
        onClick,
        style: {
          background: day.color,
          padding: "22px",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        },
      },
      React.createElement(
        "div",
        null,
        React.createElement(
          "div",
          {
            style: {
              fontSize: "14px",
              color: "#5f6368",
              marginBottom: "6px",
              letterSpacing: "0.5px",
            },
          },
          day.subtitle
        ),
        React.createElement(
          "h2",
          {
            style: {
              margin: 0,
              fontSize: "24px",
              color: "#222",
            },
          },
          day.emoji + " " + day.title
        )
      ),
      React.createElement(
        "div",
        {
          style: {
            fontSize: "28px",
            color: "#444",
          },
        },
        isOpen ? "−" : "+"
      )
    ),
    React.createElement(
      "div",
      {
        style: {
          display: isOpen ? "block" : "none",
        },
      },
      React.createElement("img", {
        src: day.image,
        alt: day.title,
        style: {
          width: "100%",
          height: "230px",
          objectFit: "cover",
          display: "block",
        },
      }),
      React.createElement(
        "div",
        {
          style: {
            padding: "20px 22px",
          },
        },
        React.createElement(
          "div",
          {
            style: {
              display: "inline-block",
              background: "#f4f4f4",
              borderRadius: "999px",
              padding: "8px 14px",
              fontSize: "14px",
              marginBottom: "12px",
              color: "#555",
              marginRight: "10px",
            },
          },
          "Budget : " + day.budget
        ),
        React.createElement(
          "div",
          {
            style: {
              display: "block",
              background: "#fff2f6",
              borderRadius: "18px",
              padding: "12px 14px",
              fontSize: "14px",
              marginBottom: "16px",
              color: "#7a4b5d",
            },
          },
          "Adresse principale : " + day.address
        ),
        React.createElement(
          "ul",
          {
            style: {
              paddingLeft: "20px",
              margin: 0,
              color: "#444",
              lineHeight: "1.8",
            },
          },
          ...day.details.map((item, index) =>
            React.createElement("li", { key: index }, item)
          )
        )
      )
    )
  );
}

function InfoCard({ title, text }) {
  return React.createElement(
    "div",
    {
      style: {
        background: "white",
        borderRadius: "24px",
        boxShadow: "0 12px 30px rgba(0,0,0,0.08)",
        padding: "22px",
        marginBottom: "20px",
      },
    },
    React.createElement(
      "h3",
      {
        style: {
          marginTop: 0,
          marginBottom: "10px",
          color: "#222",
        },
      },
      title
    ),
    React.createElement(
      "p",
      {
        style: {
          margin: 0,
          color: "#555",
          lineHeight: "1.7",
        },
      },
      text
    )
  );
}

function PlaceCard({ place }) {
  return React.createElement(
    "div",
    {
      style: {
        background: "white",
        borderRadius: "20px",
        boxShadow: "0 10px 24px rgba(0,0,0,0.06)",
        padding: "16px",
        marginBottom: "14px",
      },
    },
    React.createElement(
      "div",
      {
        style: {
          fontWeight: "700",
          color: "#222",
          marginBottom: "6px",
        },
      },
      place.name
    ),
    React.createElement(
      "div",
      {
        style: {
          color: "#666",
          fontSize: "14px",
          lineHeight: "1.6",
          marginBottom: "8px",
        },
      },
      place.address
    ),
    React.createElement(
      "div",
      {
        style: {
          display: "inline-block",
          background: "#eef6ff",
          color: "#55708d",
          borderRadius: "999px",
          padding: "6px 10px",
          fontSize: "12px",
        },
      },
      place.note
    )
  );
}

function App() {
  const [openIndex, setOpenIndex] = useState(1);

  return React.createElement(
    "div",
    {
      style: {
        fontFamily: "Inter, Arial, Helvetica, sans-serif",
        background: "linear-gradient(to bottom, #fff7ef, #fff4fb, #eef7ff)",
        minHeight: "100vh",
        padding: "30px 18px 60px",
      },
    },
    React.createElement(
      "div",
      {
        style: {
          maxWidth: "1180px",
          margin: "0 auto",
        },
      },
      React.createElement(
        "div",
        {
          style: {
            background: "rgba(255,255,255,0.78)",
            backdropFilter: "blur(8px)",
            borderRadius: "30px",
            padding: "28px",
            boxShadow: "0 16px 40px rgba(0,0,0,0.08)",
            marginBottom: "26px",
          },
        },
        React.createElement(
          "div",
          {
            style: {
              display: "inline-block",
              background: "#ffe4ef",
              color: "#c04b78",
              padding: "8px 14px",
              borderRadius: "999px",
              fontSize: "14px",
              marginBottom: "14px",
            },
          },
          "Toronto · 2 → 6 avril 2026"
        ),
        React.createElement(
          "h1",
          {
            style: {
              margin: "0 0 10px 0",
              fontSize: "48px",
              lineHeight: "1.05",
              color: "#202124",
            },
          },
          "Toronto Trip ✈️"
        ),
        React.createElement(
          "p",
          {
            style: {
              margin: 0,
              fontSize: "18px",
              color: "#5f6368",
              lineHeight: "1.7",
              maxWidth: "850px",
            },
          },
          "Clique sur chaque journée pour ouvrir le détail, voir la photo, les activités et les adresses. La CN Tower et le ferry sont sur deux soirs différents, l’aquarium est ajouté, et ton restaurant principal devient un sushi à volonté le dernier soir."
        )
      ),

      React.createElement(
        "div",
        {
          style: {
            display: "grid",
            gridTemplateColumns: "2fr 1fr",
            gap: "22px",
          },
        },
        React.createElement(
          "div",
          null,
          ...dayData.map((day, index) =>
            React.createElement(DayCard, {
              key: index,
              day,
              isOpen: openIndex === index,
              onClick: () => setOpenIndex(openIndex === index ? null : index),
            })
          )
        ),

        React.createElement(
          "div",
          null,
          React.createElement(InfoCard, {
            title: "Incontournables",
            text: "CN Tower, aquarium, Toronto Islands, St. Lawrence Market, Distillery District, Casa Loma et Royal Ontario Museum sont répartis dans le séjour.",
          }),
          React.createElement(InfoCard, {
            title: "Équilibre du voyage",
            text: "Chaque journée garde de la promenade, un spot fort à visiter, et une touche culturelle ou iconique pour que le programme soit plus complet.",
          }),
          React.createElement(InfoCard, {
            title: "Restaurant de la semaine",
            text: "Le dernier soir est maintenant réservé à un sushi, idéalement à volonté, avec Sushi Legend comme option principale dans le site.",
          }),
          React.createElement(InfoCard, {
            title: "Budget total",
            text: "Le budget remonte un peu avec l’aquarium et le sushi, donc il faudra peut-être ajuster un ou deux petits extras selon ce que tu prends sur place.",
          }),
          React.createElement(
            "div",
            {
              style: {
                marginTop: "8px",
              },
            },
            ...places.map((place, index) =>
              React.createElement(PlaceCard, { key: index, place })
            )
          )
        )
      )
    )
  );
}

root.render(React.createElement(App));
