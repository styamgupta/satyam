// lib/api/customers.js
export async function fetchCustomers(email) {
  if (!email) {
    throw new Error('Email is required for fetching customers');
  }

  const url = `/api/customers?email=${encodeURIComponent(email)}`;
  console.log('🔄 Client: Fetching customers for email:', email, 'URL:', url);

  try {
    const res = await fetch(url);
    console.log('📡 Response status:', res.status, res.statusText);

    if (!res.ok) {
      const errorText = await res.text(); // Get full error body
      console.error('💥 Client API Error:', res.status, errorText);
      throw new Error(`API Error ${res.status}: ${errorText || 'Unknown server error'}`);
    }

    const data = await res.json();
    console.log('✅ Fetched data length:', data.length);

    // Calculate balance for each (same as before)
    return data.map((c) => ({
      ...c,
      balance: c.transactions.reduce((sum, t) => {
        return t.type === 'udhari' ? sum + t.amount : sum - t.amount;
      }, 0)
    }));

  } catch (error) {
    console.error('💥 fetchCustomers full error:', error);
    throw error; // Let page handle (e.g., toast.error(error.message))
  }
}