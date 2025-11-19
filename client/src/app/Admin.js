// Tệp Admin.js (Đã đúng)

import React from "react";
import { useRouteMatch } from "react-router-dom";
import Nav from "../features/admin/Layout/Layout"; // Layout component chính
export default function Admin() {
  const match = useRouteMatch();
  return (
    <div>
      <Nav url={match.url} path={match.path} />
    </div>
  );
}
