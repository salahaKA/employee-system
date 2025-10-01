import React, { use } from 'react'
import useEmployeeStore from '../Store/useEmployeeStore'
import { Table } from 'antd'

const EmployeeTable = () => {
  const {employeeData} = useEmployeeStore((state)=> state.employeeData)

  const columns= [
    {}
  ]
  return (
    <div>
      <Table dataSource={employeeData} columns={columns}/>
    </div>
  )
}

export default EmployeeTable