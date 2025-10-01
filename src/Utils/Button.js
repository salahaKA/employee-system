import { Button } from "antd";
import React from "react";

const FormButton = (prop) => {
  const {
    type,
    variant,
    htmlType,
    style,
    onClick,
    btnText,
    danger,
    icon,
    loading,
    disabled,
    block,
    size,
    shape,
    color
  } = prop;
  return (
    <div>
      <Button
        type={type}
        variant={variant}
        htmlType={htmlType}
        style={style}
        onClick={onClick}
        danger={danger}
        icon={icon}
        loading={loading}
        disabled={disabled}
        block={block}
        size={size}
        shape={shape}
        color={color}
      >
        {btnText}
      </Button>
    </div>
  );
};

export default FormButton;
