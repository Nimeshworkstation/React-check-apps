import { useEffect, useState } from "react";
import axios from "axios";
export default function useCurrencyInfo(currency) {
  const [data, setData] = useState({});
  const getResult = async () => {
    const result = await axios.get(
      `https://v6.wwexchangerate-api.com/v6/ddfdd4ea9e7477e060854f2f/latest/${currency}`,
    );
    console.log(result.data);
    setData(result.data["conversion_rates"]);
  };

  useEffect(() => {
    getResult();
  }, [currency]);
  return data;
}
