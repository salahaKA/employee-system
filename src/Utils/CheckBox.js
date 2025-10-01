import React from "react";
import { Form, Checkbox } from "antd";

const FormCheckbox = ({ label, name, message }) => {
  return (
    <Form.Item
      name={name}
      valuePropName="checked"
      
    >
      <Checkbox>{label}</Checkbox>
    </Form.Item>
  );
};

export default FormCheckbox;
