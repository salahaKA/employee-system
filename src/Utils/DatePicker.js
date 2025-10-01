import { DatePicker, Form } from "antd";
import React from "react";

const FormDatePicker = (prop) => {
  const { label, name, message, picker, style, format, disabled, allowClear } =
    prop;
  return (
    <div>
      <Form.Item
        label={label}
        name={name}
        rules={[{ required: true, message }]}
      >
        <DatePicker
          picker={picker}
          style={style}
          format={format}
          disabled={disabled}
          allowClear={allowClear}
        />
      </Form.Item>
    </div>
  );
};

export default FormDatePicker;
