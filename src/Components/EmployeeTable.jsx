import React, { useEffect, useState } from "react";
import { Table, Avatar, Tag, Skeleton, Button } from "antd";
import useEmployeeStore from "../Store/useEmployeeStore";
import { useNavigate } from "react-router-dom";
import { PlusOutlined } from "@ant-design/icons";

const EmployeeTable = () => {
  const employeeData = useEmployeeStore((state) => state.employeeData);

  const navigate = useNavigate();

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    setLoading(true);
    const timer = setTimeout(() => setLoading(false), 1000);
    // return () => clearTimeout(timer);
  }, [employeeData]);

  const columns = [
    {
      title: "ID",
      dataIndex: "empId",
      key: "empId",
    },
    {
      title: "Name",
      dataIndex: "empName",
      key: "empName",
    },
    {
      title: "Age",
      dataIndex: "empAge",
      key: "empAge",
    },
    {
      title: "Gender",
      dataIndex: "gender",
      key: "gender",
    },
    {
      title: "Email",
      dataIndex: "empMail",
      key: "empMail",
    },
    {
      title: "Phone",
      dataIndex: "empPhone",
      key: "empPhone",
    },
    {
      title: "Department",
      dataIndex: "department",
      key: "department",
      render: (dept) => <Tag color="blue">{dept}</Tag>,
    },
    {
      title: "Role",
      dataIndex: "role",
      key: "role",
    },
    {
      title: "Joining Date",
      dataIndex: "joiningDate",
      key: "joiningDate",
    },
    {
      title: "Birth Month",
      dataIndex: "birthMonth",
      key: "birthMonth",
    },
    {
      title: "Address",
      dataIndex: "address",
      key: "address",
    },
    {
      title: "Profile",
      dataIndex: "profilePic",
      key: "profilePic",
      render: (fileList) => {
        if (!fileList || fileList.length === 0) return "No Image";

        const file = fileList[0];

        let src = "";
        if (file.originFileObj instanceof File) {
          // When it's a new file uploaded
          src = URL.createObjectURL(file.originFileObj);
        } else if (typeof file.url === "string") {
          // When AntD already provided a url
          src = file.url;
        } else if (typeof file === "string") {
          // If you stored only string path in Zustand
          src = file;
        }

        return <Avatar shape="square" size={50} src={src} />;
      },
    },

    {
      title: "Terms Accepted",
      dataIndex: "terms",
      key: "terms",
      render: (terms) => (terms ? "✔️ Yes" : "❌ No"),
    },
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
      <h2 style={{ textAlign: "center", marginBottom: 20 }}>
        Employee Table List
      </h2>

      <Button
        variant="solid"
        color="green"
        icon={<PlusOutlined />}
        style={{ marginBottom: 20 }}
        onClick={() => navigate("/employeeForm")}
      >
        CREATE Employee
      </Button>

      {loading ? (
        <Skeleton active paragraph={{ rows: 6 }} />
      ) : (
        <Table
          rowKey="empId"
          dataSource={employeeData}
          columns={columns}
          pagination={{
            pageSize: 5,
            showSizeChanger: true,
            showQuickJumper: true,
          }}
          bordered
          size="middle"
          sticky
          showHeader
          scroll={{ x: "max-content", y: 400 }}
          rowSelection={{
            type: "checkbox",
            onChange: (selectedRowKeys, selectedRows) => {
              console.log(
                "Selected keys:",
                selectedRowKeys,
                "Rows:",
                selectedRows
              );
            },
          }}
          expandable={{
            expandedRowRender: (record) => (
              <p style={{ margin: 0 }}>
                <strong>Full Address:</strong> {record.address}
              </p>
            ),
            rowExpandable: (record) => !!record.address,
          }}
          onRow={(record) => ({
            onClick: () => {
              console.log("Row clicked:", record);
              navigate(`/employeeView/${record.empId}`);
            },
          })}
        />
      )}
    </div>
  );
};

export default EmployeeTable;
