import { useState, useEffect } from 'react';

function useCurrencyInfo(currency) {
    const [data, setData] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchCurrencyInfo() {
            try {
                const response = await fetch(`https://cdn.jsdelivr.net/npm/@fawazahmed0/currency-api@latest/v1/currencies/${currency}.json`);
                if (!response.ok) {
                    throw new Error('Network response was not ok');
                }
                const data = await response.json();
                setData(data[currency]);
            } catch (error) {
                console.error('Error fetching currency info:', error);
            } finally {
                setLoading(false);
            }
        }

        fetchCurrencyInfo();
    }, [currency]);
    return data;
    //return { data, loading };
}

export default useCurrencyInfo;