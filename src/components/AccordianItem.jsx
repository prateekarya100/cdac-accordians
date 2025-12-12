import React from "react";

export default function AccordionItem({ title, content, isOpen, onToggle }) {
  return (
    <div className="border rounded mb-3 shadow-sm">
      <button
        className="w-full text-left p-3 font-semibold bg-gray-100 flex justify-between items-center hover:bg-gray-200"
        onClick={onToggle}
      >
        {title} <span>{isOpen ? "▲" : "▼"}</span>
      </button>
      {isOpen && (
        <div className="p-3 border-t bg-white text-gray-700">{content}</div>
      )}
    </div>
  );
}
