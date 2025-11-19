import React from "react";
import parse from "html-react-parser";

export default function CV({ data }) {
  const ok = "Nguyễn Văn Tèo";
  return (
    <div
      className="container"
      style={{ marginTop: "1rem", marginBottom: "2rem" }}
    >
      {data ? parse(data.content) : ""}
    </div>
  );
}
