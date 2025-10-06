import React, { useEffect, useState } from "react";
import { Table, Avatar, Tag, Skeleton, Button, Input, Row, Col } from "antd";
import useEmployeeStore from "../Store/useEmployeeStore";
import { useNavigate } from "react-router-dom";
import { PlusOutlined, SearchOutlined } from "@ant-design/icons";

const EmployeeTable = () => {
  const employeeData = useEmployeeStore((state) => state.employeeData);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);
  const [searchText, setSearchText] = useState("");
  const [filteredData, setFilteredData] = useState(employeeData);

  // useEffect(() => {
  //   setLoading(true);
  //   const timer = setTimeout(() => setLoading(false), 1000);
  //   // return () => clearTimeout(timer);
  // }, [employeeData]);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => {
      setLoading(false);
      setFilteredData(employeeData); // reset filter on data change
    }, 1000);
    return () => clearTimeout(timer);
  }, [employeeData]);

  const handleSearch = (e) => {
    const value = e.target.value.toLowerCase();
    setSearchText(value);

    const filtered = employeeData.filter((item) =>
      Object.values(item).some(
        (field) =>
          field &&
          field.toString().toLowerCase().includes(value) // search in all fields
      )
    );
    setFilteredData(filtered);
  };

  const columns = [
    { title: "ID", dataIndex: "empId", key: "empId" },
    { title: "Name", dataIndex: "empName", key: "empName" },
    { title: "Age", dataIndex: "empAge", key: "empAge" },
    { title: "Gender", dataIndex: "gender", key: "gender" },
    { title: "Email", dataIndex: "empMail", key: "empMail" },
    { title: "Phone", dataIndex: "empPhone", key: "empPhone" },
    {
      title: "Department",
      dataIndex: "department",
      key: "department",
      filters: [
        { text: "HR", value: "HR" },
        { text: "IT", value: "IT" },
        { text: "Finance", value: "Finance" },
        { text: "Marketing", value: "Marketing" },
      ],
      onFilter: (value, record) => record.department === value,
      render: (dept) => <Tag color="blue">{dept}</Tag>,
    },
    { title: "Role", dataIndex: "role", key: "role" },
    { title: "Joining Date", dataIndex: "joiningDate", key: "joiningDate" },
    { title: "Birth Month", dataIndex: "birthMonth", key: "birthMonth" },
    { title: "Address", dataIndex: "address", key: "address" },
  ];

  return (
    <div
      style={{
        width: "95%",
        margin: "40px auto",
        padding: "20px",
        background: "#fff",
        borderRadius: 10,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>Employee Table List</h2>

      <Row justify="space-between" style={{ marginBottom: 20 }}>
        <Col>
          <Button
            type="primary"
            icon={<PlusOutlined />}
            onClick={() => navigate("/employeeForm")}
          >
            CREATE Employee
          </Button>
        </Col>
        <Col>
          <Input
            prefix={<SearchOutlined />}
            placeholder="Search employees..."
            value={searchText}
            onChange={handleSearch}
            allowClear
            style={{ width: 250 }}
          />
        </Col>
      </Row>

      {loading ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : (
        <Table
          rowKey="empId"
          dataSource={filteredData}
          columns={columns}
          pagination={{ pageSize: 5, showSizeChanger: true, showQuickJumper: true }}
          bordered
          sticky
          scroll={{ x: "max-content", y: 400 }}
        />
      )}
    </div>
  );
};

export default EmployeeTable;
