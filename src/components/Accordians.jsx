import React, { useState } from "react";
import AccordionItem from "./AccordianItem";

export default function Accordions() {
  const [openIndex, setOpenIndex] = useState(null); // tracks which item is open

  const accordionData = [
    {
      title: "What is React?",
      content: "React is a JavaScript library for building user interfaces.",
    },
    {
      title: "What is an Accordion?",
      content:
        "An accordion is a UI component that expands/collapses to show or hide content.",
    },
    {
      title: "Why use Accordions?",
      content: "Accordions help organize large content in a compact way.",
    },
    {
      title: "What are React Components?",
      content:
        "Components let you split the UI into independent, reusable pieces.",
    },
  ];

  const handleToggle = (index) => {
    setOpenIndex(openIndex === index ? null : index); // close if already open
  };

  return (
    <div className="max-w-lg mx-auto p-6">
      <h1 className="text-2xl font-bold mb-4">React Accordions</h1>
      {accordionData.map((item, index) => (
        <AccordionItem
          key={index}
          title={item.title}
          content={item.content}
          isOpen={openIndex === index}
          onToggle={() => handleToggle(index)}
        />
      ))}
    </div>
  );
}
