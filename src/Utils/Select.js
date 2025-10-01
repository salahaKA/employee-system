import { Form, Select } from "antd";
import React from "react";
const {Option}= Select;

const FormSelect = (prop) => {
    const {label, name, message, pattern, patternMsg, placeholder, departmentList}= prop;
  return (
    <div>
      <Form.Item
        label={label}
        name={name}
        rules={[{ required: true, message: message}, { pattern: pattern, message: patternMsg }]}
        hasFeedback
      >
        <Select placeholder={placeholder}>
          {departmentList.map((department, index) => (
            <Option key={index} value={department.toLocaleLowerCase()}>
              {department}
            </Option>
          ))}
        </Select>
      </Form.Item>
    </div>
  );
};

export default FormSelect;
