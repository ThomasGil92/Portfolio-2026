# Configuration Upstash Redis

## Problème résolu

En production, le système de fichiers est en lecture seule (`EROFS: read-only file system`). Les données des visites sont maintenant stockées dans **Upstash Redis** au lieu de fichiers JSON locaux.

## Configuration

### 1. Créer une base de données Upstash Redis

1. Allez sur [https://console.upstash.com/](https://console.upstash.com/)
2. Créez un compte ou connectez-vous
3. Créez une nouvelle base de données Redis
4. Copiez les valeurs suivantes :
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`

### 2. Configuration locale

Ajoutez ces variables dans votre fichier `.env` :

```env
UPSTASH_REDIS_REST_URL=https://your-redis-url.upstash.io
UPSTASH_REDIS_REST_TOKEN=your_token_here
```

### 3. Configuration Vercel (Production)

1. Allez dans les paramètres de votre projet Vercel
2. Allez dans **Settings** → **Environment Variables**
3. Ajoutez les deux variables :
   - `UPSTASH_REDIS_REST_URL`
   - `UPSTASH_REDIS_REST_TOKEN`
4. Redéployez votre application

## Architecture

### Fichiers modifiés

- `app/api/visits/route.ts` - Utilise maintenant `visitRedisRepository`
- `app/api/visits/stats/route.ts` - Utilise maintenant `visitRedisRepository`

### Nouveaux fichiers

- `src/infra/repositories/visit.redis.repository.ts` - Implémentation Redis du repository

### Structure des données

Les visites sont stockées dans Redis sous la clé `visits` sous forme de tableau JSON :

```json
[
  {
    "id": "uuid",
    "country": "France",
    "countryCode": "FR",
    "city": "Paris",
    "referrer": "https://google.com",
    "timestamp": "2026-02-12T10:23:00.000Z",
    "userAgent": "Mozilla/5.0...",
    "ip": "1.2.3.4"
  }
]
```

## Migration des données existantes (optionnel)

Si vous avez des données dans `data/visits.json`, vous pouvez les migrer :

```bash
# Lire les données existantes
cat data/visits.json

# Les copier manuellement dans Upstash via leur console web
# ou créer un script de migration si nécessaire
```

## Vérification

Pour tester que tout fonctionne :

```bash
# En local
pnpm dev

# Tester l'API
curl http://localhost:3000/api/visits
curl http://localhost:3000/api/visits/stats
```
