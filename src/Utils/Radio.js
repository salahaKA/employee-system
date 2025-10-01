import React from "react";
import { Form, Radio } from "antd";

const FormRadio = ({ label, name, message, options = [] }) => {
  return (
    <Form.Item
      label={label}
      name={name}
      rules={[{ required: true, message }]}
    >
      <Radio.Group>
        {options.map((option, index) => (
          <Radio key={index} value={option.toLowerCase()}>
            {option}
          </Radio>
        ))}
      </Radio.Group>
    </Form.Item>
  );
};

export default FormRadio;
