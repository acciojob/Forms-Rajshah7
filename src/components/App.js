import React from "react";
import { Link, Routes, Route } from "react-router-dom";

import Form from "./Form";
import FormRef from "./FormRef";
import FormState from "./FormState";

const App = () => {
  return (
    <div>
      <nav>
        <Link id="form-link" to="/">
          Form
        </Link>

        {" | "}

        <Link id="form-ref-link" to="/form-ref">
          FormRef
        </Link>

        {" | "}

        <Link id="form-state-link" to="/form-state">
          FormState
        </Link>
      </nav>

      <Routes>
        <Route path="/" element={<Form />} />
        <Route path="/form-ref" element={<FormRef />} />
        <Route path="/form-state" element={<FormState />} />
      </Routes>
    </div>
  );
};

export default App;