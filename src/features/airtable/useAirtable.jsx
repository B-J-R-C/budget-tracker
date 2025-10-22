import { useState, useEffect, useCallback, useMemo } from 'react';
import axios from 'axios';

// --- Config (Vite envs) ---
const AIRTABLE_API_URL = 'https://api.airtable.com/v0';
const BASE_ID = import.meta.env.VITE_AIRTABLE_BASE_ID;
const TABLE_NAME = 'Transactions';
const API_TOKEN = import.meta.env.VITE_AIRTABLE_API_TOKEN;


const buildClient = () => {
  if (
    !BASE_ID ||
    !API_TOKEN ||
    String(BASE_ID).startsWith('YOUR_') ||
    String(API_TOKEN).startsWith('YOUR_')
  ) {
    return null;
  }

  return axios.create({
    baseURL: `${AIRTABLE_API_URL}/${BASE_ID}/${TABLE_NAME}`,
    headers: {
      Authorization: `Bearer ${API_TOKEN}`,
      'Content-Type': 'application/json',
    },
  });
};

export const useAirtable = () => {
  const [transactions, setTransactions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState(null);


  const airtableClient = useMemo(() => buildClient(), []);

  // Clear credential issues up front
  useEffect(() => {
    if (!airtableClient) {
      setError(
        'Missing Airtable credentials. Check VITE_AIRTABLE_BASE_ID and VITE_AIRTABLE_API_TOKEN in .env.local, then restart the dev server.'
      );
    }
  }, [airtableClient]);

  // --- Fetch transactions ---
  const fetchTransactions = useCallback(async () => {
    if (!airtableClient) return () => {};

    const controller = new AbortController();
    setIsLoading(true);

    try {
      const response = await airtableClient.get('/', { signal: controller.signal });

      const cleaned = response.data.records.map((r) => ({
        id: r.id,
        ...r.fields,
        Amount: parseFloat(r?.fields?.Amount ?? 0),
      }));

      // newest first
      setTransactions(cleaned.reverse());
      setError(null);
    } catch (err) {
      if (axios.isCancel(err) || err?.code === 'ERR_CANCELED') {
        // unmounted — ignore
      } else {
        const status = err?.response?.status;
        const apiErr = err?.response?.data?.error;
        const apiMsg = apiErr?.message || apiErr?.type;

        let display =
          status
            ? `Failed to fetch: HTTP ${status}${apiMsg ? ` — ${apiMsg}` : ''}`
            : 'Failed to fetch data from Airtable. Network error.';

        if (status === 401 || status === 403) {
          display += ' (Check token scopes and base access: need data.records:read.)';
        } else if (status === 404) {
          display += ' (Table name mismatch — ensure it is exactly "Transactions".)';
        }

        setError(display);
        console.error('Airtable Fetch Error:', {
          status,
          data: err?.response?.data,
          raw: err,
        });
      }
    } finally {
      setIsLoading(false);
    }

    return () => controller.abort();
  }, [airtableClient]);

  // Initial fetch
  useEffect(() => {
    let cleanup;
    fetchTransactions().then((fn) => (cleanup = fn));
    return () => {
      if (cleanup) cleanup();
    };
  }, [fetchTransactions]);


  const addTransaction = useCallback(
    async (newTx) => {
      if (!airtableClient) {
        setError('Cannot add transaction. API client not initialized.');
        return false;
      }

      try {
        setError(null);

        // Normalize inputs
        const amount = Number.isFinite(+newTx.amount) ? +newTx.amount : 0;
        const isoDate = (() => {
          if (!newTx.date) return undefined;
          const d = new Date(newTx.date);
          return Number.isNaN(d.getTime()) ? newTx.date : d.toISOString().slice(0, 10);
        })();

        const payload = {
          records: [
            {
              fields: {
                Description: newTx.description ?? '',
                Amount: amount,
                Category: newTx.category ?? '',
                Date: isoDate,
              },
            },
          ],
        };

        const { data } = await airtableClient.post('/', payload);
        const createdRecord = data.records[0];

        setTransactions((prev) => [
          {
            id: createdRecord.id,
            ...createdRecord.fields,
            Amount: parseFloat(createdRecord?.fields?.Amount ?? 0),
          },
          ...prev,
        ]);

        return true;
      } catch (err) {
        const status = err?.response?.status;
        const apiErr = err?.response?.data?.error;
        const apiMsg = apiErr?.message || apiErr?.type;

        let display =
          status
            ? `Failed to add: HTTP ${status}${apiMsg ? ` — ${apiMsg}` : ''}`
            : 'Failed to add transaction. Network error.';

        if (status === 401 || status === 403) {
          display += ' (Check token scopes and base access: need data.records:write.)';
        } else if (status === 404) {
          display += ' ("Transactions")';
        } else if (status === 422) {
          display +=
            ' ()';
        }

        setError(display);
        console.error('Airtable Post Error:', {
          status,
          data: err?.response?.data,
          raw: err,
        });
        return false;
      }
    },
    [airtableClient]
  );

  return { transactions, isLoading, error, addTransaction, fetchTransactions };
};




