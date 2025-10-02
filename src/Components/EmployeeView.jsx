import React from "react";
import { useParams, useNavigate } from "react-router-dom";
import { Descriptions, Button, Avatar, Tag, Row, Col } from "antd";
import useEmployeeStore from "../Store/useEmployeeStore";

const ViewEmp = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const employeeData = useEmployeeStore((state) => state.employeeData);

  const employee = employeeData.find((emp) => String(emp.empId) === id);

  if (!employee) {
    return <p style={{ textAlign: "center" }}>Employee not found</p>;
  }

  return (
    <div
      style={{
        width: "80%",
        margin: "40px auto",
        padding: "30px",
        background: "#fff",
        borderRadius: 10,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <Button onClick={() => navigate(-1)} style={{ marginBottom: 24 }}>
        Back
      </Button>

      <Row gutter={32}>
        <Col span={6} style={{ textAlign: "center" }}>
          {employee.profilePic?.length > 0 ? (
            <Avatar
              shape="square"
              size={120}
              src={
                typeof employee.profilePic[0] === "string"
                  ? employee.profilePic[0]
                  : employee.profilePic[0].url
                  ? employee.profilePic[0].url
                  : employee.profilePic[0].originFileObj instanceof File
                  ? URL.createObjectURL(employee.profilePic[0].originFileObj)
                  : ""
              }
            />
          ) : (
            <Avatar shape="square" size={120}>
              N/A
            </Avatar>
          )}
        </Col>

        <Col span={18}>
          <Descriptions
            title="Employee Details"
            // bordered
            // column={2}
            layout="horizontal"
            size="middle"
          >
            <Descriptions.Item label="Employee ID">
              {employee.empId}
            </Descriptions.Item>
            <Descriptions.Item label="Name">{employee.empName}</Descriptions.Item>
            <Descriptions.Item label="Age">{employee.empAge}</Descriptions.Item>
            <Descriptions.Item label="Gender">{employee.gender}</Descriptions.Item>
            <Descriptions.Item label="Email">{employee.empMail}</Descriptions.Item>
            <Descriptions.Item label="Phone">{employee.empPhone}</Descriptions.Item>
            <Descriptions.Item label="Department">
              <Tag color="blue">{employee.department}</Tag>
            </Descriptions.Item>
            <Descriptions.Item label="Role">{employee.role}</Descriptions.Item>
            <Descriptions.Item label="Joining Date">{employee.joiningDate}</Descriptions.Item>
            <Descriptions.Item label="Birth Month">{employee.birthMonth}</Descriptions.Item>
            <Descriptions.Item label="Terms Accepted">
              {employee.terms ? "✔️ Yes" : "❌ No"}
            </Descriptions.Item>
            <Descriptions.Item label="Address" span={2}>
              {employee.address}
            </Descriptions.Item>
          </Descriptions>
        </Col>
      </Row>
    </div>
  );
};

export default ViewEmp;
