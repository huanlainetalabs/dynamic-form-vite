import React from "react";
import { Card } from "antd";
import DynamicForm from "./components/DynamicForm";
import "antd/dist/reset.css";
const App: React.FC = () => {
  return (
    <Card
      title="Dynamic Filter Form"
      style={{ width: 900, margin: "50px auto" }}
    >
      <DynamicForm />
    </Card>
  );
};

export default App;
