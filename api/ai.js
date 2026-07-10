// api/ai.js
// Função serverless da Vercel: recebe o pedido de análise do app
// e repassa para a Anthropic usando a chave secreta guardada no
// servidor (variável de ambiente ANTHROPIC_API_KEY).
// A chave NUNCA fica exposta no HTML/JS do navegador.

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.status(405).json({ error: 'Method not allowed' });
    return;
  }

  const apiKey = process.env.ANTHROPIC_API_KEY;
  if (!apiKey) {
    res.status(500).json({ error: 'ANTHROPIC_API_KEY não configurada no servidor.' });
    return;
  }

  try {
    const { model, max_tokens, messages } = req.body || {};

    if (!messages) {
      res.status(400).json({ error: 'Campo "messages" é obrigatório.' });
      return;
    }

    const safeMaxTokens = Math.min(Number(max_tokens) || 1000, 4500);

    console.log('Chamando Anthropic. Modelo:', model || 'claude-sonnet-5', 'max_tokens:', safeMaxTokens);

    const anthropicRes = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': apiKey,
        'anthropic-version': '2023-06-01',
      },
      body: JSON.stringify({
        model: model || 'claude-sonnet-5',
        max_tokens: safeMaxTokens,
        messages,
      }),
    });

    const data = await anthropicRes.json();
    console.log('Resposta Anthropic. Status:', anthropicRes.status);
    res.status(anthropicRes.status).json(data);
  } catch (err) {
    console.error('Erro na função ai:', err.message, err.stack);
    res.status(500).json({ error: 'Erro ao chamar a IA: ' + err.message });
  }
}
