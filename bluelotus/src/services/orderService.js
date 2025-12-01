const endpoint = import.meta.env.VITE_ORDER_ENDPOINT;

export async function submitOrder(payload) {
  const body = {
    ...payload,
    submittedAt: new Date().toISOString()
  };

  if (endpoint) {
    const response = await fetch(endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(body)
    });

    if (!response.ok) {
      const text = await response.text().catch(() => '');
      throw new Error(text || 'Objednávku se nepodařilo odeslat.');
    }

    const data = await response.json().catch(() => ({}));
    return data.message || 'Objednávka byla přijata.';
  }

  await new Promise((resolve) => setTimeout(resolve, 600));
  console.info('[orderService] Demo submit', body);
  return 'Objednávka byla vytvořena (demo). Přidejte VITE_ORDER_ENDPOINT pro reálné odeslání.';
}
