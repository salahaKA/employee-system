import { Form } from "antd";
import TextArea from "antd/es/input/TextArea";
import React from "react";

const FormTextArea = (prop) => {
  const { label,
    name,
    message,
    rows,
    placeholder,
    maxLength,
    showCount,
    autoSize,
    
    disabled,
    pattern,
    patternMsg, } = prop;
  return (
    <div>
      <Form.Item
      label={label}
      name={name}
      hasFeedback
      rules={[
        { required: true, message: message },
        pattern && { pattern: pattern, message: patternMsg },
      ].filter(Boolean)}
      
    >
      <TextArea
        rows={rows}
        placeholder={placeholder}
        maxLength={maxLength}
        showCount={showCount}
        autoSize={autoSize}
        allowClear
        disabled={disabled}
        
      />
    </Form.Item>
    </div>
  );
};

export default FormTextArea;
