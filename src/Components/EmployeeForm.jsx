import React, { useEffect } from "react";
import { Form, Row, Col } from "antd"; 
import toast, { Toaster } from "react-hot-toast";
import FormInput from "../Utils/Input";
import FormSelect from "../Utils/Select";
import FormDatePicker from "../Utils/DatePicker";
import FormTextArea from "../Utils/TextArea";
import FormCheckbox from "../Utils/CheckBox";
import FormUpload from "../Utils/Upload";
import FormRadio from "../Utils/Radio";
import FormButton from "../Utils/Button";
import useEmployeeStore from "../Store/useEmployeeStore";
import { useNavigate } from "react-router-dom";



const EmployeeForm = () => {
  // const {addEmployee, employeeData} = useEmployeeStore();
  const employeeData = useEmployeeStore((state) => state.employeeData);
  const addEmployee = useEmployeeStore((state)=> state.addEmployee);

  const [form] = Form.useForm();

  const navigate = useNavigate();

  useEffect(()=>{
    console.log("sgafda", employeeData)
  },[employeeData])

  const onFinish = (values) => {
    try {
      // setEmployee(values);
      addEmployee(values)
      toast.success("Form submitted successfully!");
      console.log("Added Employee data:", values);
      console.log("Employee data on store:", employeeData);
      form.resetFields();
    } catch (err) {
      toast.error("Failed to submit!");
      console.error("Error submit form", err);
    }
    navigate('/employeeTable')
  };
  return (
    <div
       style={{
        width: "100%",
        maxWidth: 1000,
        margin: "50px auto",
        padding: "30px",
        background: "#fff",
        borderRadius: 10,
        boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
      }}
    >
      <h1 style={{ textAlign: "center", marginBottom: 30 }}>EmployeeForm</h1>
      <Toaster />
      <Form form={form} layout="vertical" onFinish={onFinish} autoComplete="on">
        <Row gutter={16}>
          <Col xs={24} sm={12}>
            <FormInput
              name="empId"
              label="Employee ID"
              message="Please enter employee ID"
              type="text"
              placeholder="ID"
              pattern={/^[A-Za-z0-9]{3,10}$/}
              patternMsg="ID must be 3-10 characters (letters & numbers only)"
            />
          </Col>
          <Col xs={24} sm={12}>
            <FormInput
              name="empName"
              label="Employee Name"
              message="Please enter employee name"
              type="text"
              placeholder="Name"
              pattern={/^[a-zA-Z\s]+$/}
              patternMsg="Name must contain only letters"
            />
          </Col>
          <Col xs={24} sm={12}>
            <FormInput
              name="empAge"
              label="Employee Age"
              message="Please enter employee Age"
              type="number"
              placeholder="Age"
            />
          </Col>
          <Col xs={24} sm={12}>
            <FormRadio
              label="Gender"
              name="gender"
              message="Please select gender"
              options={["Male", "Female", "Other"]}
            />
          </Col>

          <Col xs={24} sm={12}>
            <FormInput
              name="empMail"
              label="Employee Mail"
              message="Please enter employee Mail"
              type="email"
              placeholder="Mail"
              pattern={/^[a-zA-Z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,4}$/}
              patternMsg="Please entervalid emaileg: example@gmail.com"
            />
          </Col>
          <Col xs={24} sm={12}>
            <FormInput
              name="empPhone"
              label="Employee Number"
              message="Please enter phone number"
              type="text"
              placeholder="Phone Number"
              pattern={/^[0-9]{10}$/}
              patternMsg="Phone number must be 10 digits"
            />
          </Col>

          <Col xs={24} sm={12}>
            <FormSelect
              label="Department"
              name="department"
              message="Please select department"
              placeholder="Select Department"
              departmentList={[
                "HR",
                "Finance",
                "Development",
                "Trainee",
                "Tester",
              ]}
            />
          </Col>

          <Col xs={24} sm={12}>
            <FormInput
              name="role"
              label="Role"
              message="Please enter Job role"
              type="text"
              placeholder="Job Role"
            />
          </Col>

          <Col xs={24} sm={12}>
            <FormDatePicker
              label="Joining Date"
              name="joiningDate"
              message="Please select joining date"
              picker="date"
              format="DD-MM-YYYY"
              style={{ width: "100%" }}
            />
          </Col>

          <Col xs={24} sm={12}>
            <FormDatePicker
              label="Birth Month"
              name="birthMonth"
              message="Please select birth month"
              picker="month"
              format="MMMM YYYY"
              style={{ width: "100%" }}
            />
          </Col>

          <Col xs={24} sm={12}>
            <FormTextArea
              label="Address"
              name="address"
              message="Please enter address"
              rows={3}
              placeholder="Enter full address"
              maxLength={200}
              showCount
              autoSize={{ minRows: 3, maxRows: 6 }}
              allowClear
              pattern={/^[A-Za-z0-9\s,.-]+$/}
              patternMsg="Address should only contain letters, numbers, and punctuation"
            />
          </Col>

          <Col xs={24} sm={12}>
            <FormUpload
              label="Profile Picture"
              name="profilePic"
              message="Please upload a profile picture"
              maxCount={1}
            />
          </Col>

          <Col xs={24} sm={12}>
            <FormCheckbox
              label="I accept the Terms and Conditions"
              name="terms"
              message="You must accept the terms"
            />
          </Col>
        </Row>

        <Row gutter={16} style={{ marginTop: 20 }} justify="end">
          <Col>
            <FormButton variant="solid" color="green" htmlType="submit" btnText="SUBMIT" />
          </Col>
          <Col>
            <FormButton type="primary" danger htmlType="reset" btnText="RESET" />
          </Col>
        </Row>
      </Form>
    </div>
  );
};

export default EmployeeForm;
