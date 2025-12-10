import axios from "axios";
import { createContext, useState } from "react";

export const DataContext = createContext(null);

export const DataProvider = ({ children }) => {
    const [data , setData] = useState()

    const fetchProducts = async () => {
        try {
            const res = await axios.get('https://fakestoreapi.com/products');
            // console.log(res);
            const productData = res.data;
            setData(productData)
        } catch (error) {
            console.log(error);
        }
    };
        const getUniqueCategory=(data,property)=>{
            let newVal = data?.map((curElem)=>{
                return curElem[property]
            })
            newVal = [...new Set(newVal)]
            return newVal
        }
        const categoryOnlyData = getUniqueCategory(data,'category')

    return (
        <DataContext.Provider value={{data,setData, fetchProducts ,categoryOnlyData }}>
            {children}
        </DataContext.Provider>
    );
};
