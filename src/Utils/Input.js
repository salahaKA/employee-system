import { Form, Input } from "antd";
import React from "react";

const FormInput = (prop) => {
  const {
    name,
    label,
    message,
    type,
    placeholder,
    tooltip,
    pattern,
    patternMsg,
    size = "middle",
    disabled,
    readOnly,
    maxLength,
    showCount,
    autoFocus,
    prefix,
    suffix,
    addonBefore,
    addonAfter,
    status,
    onChange,
    value,
  } = prop;
  return (
    <div>
      <Form.Item
        name={name}
        label={label}
        rules={[
          { required: true, message: message },
          { pattern: pattern, message: patternMsg },
        ]}
        tooltip={tooltip}
        
      >
        <Input
          type={type}
          placeholder={placeholder}
          size={size}
          disabled={disabled}
          readOnly={readOnly}
          maxLength={maxLength}
          showCount={showCount}
          autoFocus={autoFocus}
          prefix={prefix}
          suffix={suffix}
          addonBefore={addonBefore}
          addonAfter={addonAfter}
          status={status}
          hasFeedback
          allowClear
          onChange={onChange}
          value={value}
        />
      </Form.Item>
    </div>
  );
};

export default FormInput;
