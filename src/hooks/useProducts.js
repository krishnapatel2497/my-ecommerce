import { useQuery } from "@tanstack/react-query"
import { getProducts } from "../service/productApi"

export const useProducts = () => {
    return useQuery({
        queryKey: ["products"],               //folder name
        queryFn: getProducts,               //data fetcher
        staleTime: 5 * 60 * 1000,           // freshness timer  || Data stays fresh for 5 minutes
        gcTime: 10 * 60 * 1000,             //storage expiry  || Garbage Collection Time , Keep data in memory for 10 minutes even if not used”
        refetchOnWindowFocus: false,        //When user switches tabs and comes back:   Don’t refetch API automatically
        refetchOnMount: false,              //Don’t refetch if data already exists
    })
}


{/*Fetches data
Caches data
Manages loading/error states
Handles background updates */}