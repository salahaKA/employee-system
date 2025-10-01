import { create } from "zustand";
import { persist } from "zustand/middleware";

const useEmployeeStore = create(persist((set)=>({
    employeeData: [],
    addEmployee : (emp)=> set((state)=> ({
        employeeData: [...state.employeeData, emp],
    })),
    clearEmployees: ()=>set({employeeData:[]}),
    
}),
{
    name: "employee-storage"
}
))

export default useEmployeeStore;