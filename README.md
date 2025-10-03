# Treasure Map (JavaScript, Node.js)

Implémentation **clean architecture** en **JavaScript (Node.js 18+)** — sans dépendances externes.

## Structure
```
src/
  domain/
    models.js
  application/
    services/
      simulator.js
  infrastructure/
    io/
      parser.js
      writer.js
  interfaces/
    controllers/
      cli.js
tests/
  simulator.test.js
```

## Lancer
```bash
# tests (Node >= 18)
npm test

# exécution
node src/interfaces/controllers/cli.js input.txt output.txt
# si output est omis : écrit output.txt à côté de l'entrée
```
