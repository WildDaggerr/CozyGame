export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'POST, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');
  if (req.method === 'OPTIONS') return res.status(200).end();
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });

  const { vibes, platforms, pace, played } = req.body;

  const prompt = `You are a cozy games expert with knowledge of thousands of games. Recommend exactly 6 real cozy video games based on:
- Vibes wanted: ${vibes.join(', ')}
- Platform: ${platforms.length > 0 ? platforms.join(', ') : 'any'}
- Pace: ${pace || 'any'}
- Already played (exclude these): ${played.length > 0 ? played.join(', ') : 'none'}

Include a mix of well-known titles and hidden gems. All games must be real and actually exist.
Respond ONLY with a valid JSON array, no markdown, no explanation. Each object:
{"title":"...","emoji":"...","description":"2 engaging sentences about the game and why it fits these vibes","tags":["tag1","tag2","tag3"],"platforms":["PC / Steam"],"price":"$XX.XX"}`;

  try {
    const response = await fetch('https://api.anthropic.com/v1/messages', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'x-api-key': process.env.ANTHROPIC_API_KEY,
        'anthropic-version': '2023-06-01'
      },
      body: JSON.stringify({
        model: 'claude-sonnet-4-20250514',
        max_tokens: 1500,
        messages: [{ role: 'user', content: prompt }]
      })
    });

    const data = await response.json();
    const text = data.content.filter(c => c.type === 'text').map(c => c.text).join('');
    const clean = text.replace(/```json|```/g, '').trim();
    const start = clean.indexOf('[');
    const end = clean.lastIndexOf(']');
    const games = JSON.parse(clean.slice(start, end + 1));
    res.status(200).json({ games });
  } catch (e) {
    res.status(500).json({ error: e.message });
  }
}
