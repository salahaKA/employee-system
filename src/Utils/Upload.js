import React from "react";
import { Form, Upload, Button } from "antd";
import { UploadOutlined } from "@ant-design/icons";

const FormUpload = (props) => {
  const {
    name,
    label,
    message,
    maxCount = 1,
    icon = <UploadOutlined />,
    text = "Upload",
    valuePropName = "fileList",
  } = props;

  const normFile = (e) => {
    if (Array.isArray(e)) return e;
    return e?.fileList;
  };

  return (
    <Form.Item
      name={name}
      label={label}
      valuePropName={valuePropName}
      getValueFromEvent={normFile}
      rules={[{ required: true, message }]}
    >
      <Upload beforeUpload={() => false} maxCount={maxCount} listType="picture">
        <Button icon={icon}>{text}</Button>
      </Upload>
    </Form.Item>
  );
};

export default FormUpload;
