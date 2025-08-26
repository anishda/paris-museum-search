import express from 'express';
// Supprimez cette ligne : import fetch from 'node-fetch';
import cors from 'cors';
import dotenv from 'dotenv';

dotenv.config();

const app = express();
const PORT = 3000;
const TOKEN = process.env.PARISMUSEES_API_KEY;

if (!TOKEN) throw new Error("PARISMUSEES_API_KEY is not set in .env");

app.use(cors());
app.use(express.json());

app.post('/api/search', async (req, res) => {
    const { queryText } = req.body as { queryText?: string };
    if (!queryText) return res.status(400).json({ error: 'queryText is required' });

    const graphqlQuery = {
        query: `
      {
        nodeQuery(filter: {conditions: {field: "title", value: "%${queryText}%", operator: LIKE}}) {
          count
          entities {
            entityUuid
            entityLabel
            ... on NodeOeuvre {
              fieldLrefAdlib
            }
          }
        }
      }
    `
    };

    try {
        const response = await fetch('https://apicollections.parismusees.paris.fr/graphql', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json',
                'Authorization': `Bearer ${TOKEN}`
            },
            body: JSON.stringify(graphqlQuery)
        });
        const data = await response.json();
        res.json(data);
    } catch (err) {
        console.error(err);
        res.status(500).json({ error: 'Error while searching' });
    }
});

app.listen(PORT, () => console.log(`Server running on http://localhost:${PORT}`));