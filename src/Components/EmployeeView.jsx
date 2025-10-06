import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Card, Descriptions, Button, Avatar, Tag, Row, Col, Divider } from "antd";
import useEmployeeStore from "../Store/useEmployeeStore";

const ViewEmp = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const employeeData = useEmployeeStore((state) => state.employeeData);

  const employee = employeeData.find((emp) => String(emp.empId) === id);

  if (!employee) {
    return <p style={{ textAlign: "center", marginTop: 50 }}>Employee not found</p>;
  }

  const avatarSrc =
    employee.profilePic?.length > 0
      ? typeof employee.profilePic[0] === "string"
        ? employee.profilePic[0]
        : employee.profilePic[0].url
        ? employee.profilePic[0].url
        : employee.profilePic[0].originFileObj instanceof File
        ? URL.createObjectURL(employee.profilePic[0].originFileObj)
        : ""
      : null;

  return (
    <div style={{ width: "85%", margin: "40px auto" }}>
      <Button onClick={() => navigate(-1)} style={{ marginBottom: 24 }}>
        Back
      </Button>

      <Card
        style={{ borderRadius: 10, boxShadow: "0 6px 18px rgba(0,0,0,0.1)" }}
        bodyStyle={{ padding: 24 }}
      >
        {/* Header Section */}
        <Row gutter={24} align="middle" style={{ marginBottom: 24 }}>
          <Col span={4} style={{ textAlign: "center" }}>
            <Avatar
              shape="square"
              size={100}
              src={avatarSrc || undefined}
              style={{ backgroundColor: avatarSrc ? "transparent" : "#87d068" }}
            >
              {!avatarSrc && employee.empName?.charAt(0)}
            </Avatar>
          </Col>
          <Col span={20}>
            <h2 style={{ marginBottom: 8 }}>{employee.empName}</h2>
            <Tag color="blue" style={{ fontSize: 14 }}>
              {employee.role}
            </Tag>
            <p style={{ marginTop: 4, color: "gray" }}>{employee.department}</p>
          </Col>
        </Row>

        <Divider />

        {/* Details Section */}
        <Row gutter={[16, 12]}>
          <Col xs={24} sm={12}>
            <b>Employee ID:</b> {employee.empId}
          </Col>
          <Col xs={24} sm={12}>
            <b>Age:</b> {employee.empAge}
          </Col>
          <Col xs={24} sm={12}>
            <b>Gender:</b> {employee.gender}
          </Col>
          <Col xs={24} sm={12}>
            <b>Email:</b> {employee.empMail}
          </Col>
          <Col xs={24} sm={12}>
            <b>Phone:</b> {employee.empPhone}
          </Col>
          <Col xs={24} sm={12}>
            <b>Joining Date:</b> {employee.joiningDate}
          </Col>
          <Col xs={24} sm={12}>
            <b>Birth Month:</b> {employee.birthMonth}
          </Col>
          <Col xs={24} sm={12}>
            <b>Terms Accepted:</b>{" "}
            {employee.terms ? <Tag color="green">Yes</Tag> : <Tag color="red">No</Tag>}
          </Col>
          <Col xs={24}>
            <b>Address:</b> {employee.address}
          </Col>
        </Row>
        <Row justify={"end"}>
          <Col>
          <Button  style={{ marginRight: 8 }}>EDIT</Button>
          <Button>DELETE</Button></Col>
        </Row>
      </Card>
    </div>
  );
};

export default ViewEmp;
