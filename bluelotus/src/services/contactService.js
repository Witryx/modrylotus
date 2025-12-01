const endpoint = import.meta.env.VITE_CONTACT_ENDPOINT;

export async function submitContact(payload) {
  const body = {
    ...payload,
    source: 'bluelotus-site',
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
      throw new Error(text || 'Odeslání se nepodařilo.');
    }

    const data = await response.json().catch(() => ({}));
    return data.message || 'Zpráva byla odeslána.';
  }

  await new Promise((resolve) => setTimeout(resolve, 500));
  console.info('[contactService] Demo submit', body);
  return 'Zpráva byla uložena (demo režim). Přidejte VITE_CONTACT_ENDPOINT pro reálný backend.';
}
