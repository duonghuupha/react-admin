import {useEffect, useState, useCallback} from "react";
import {getUnitsApi, createUnitsApi, updateUnitsApi, deleteUnitsApi, getCategoryApi, createCategoryApi, updateCategoryApi, deleteCategoryApi} from "../services/categlobal.service";

export default function useCateglobal(){
    const [units, setUnits] = useState([]);
    const [loadding, setLoading]
}