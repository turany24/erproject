# Next.js TypeScript Professional Architecture Skill

## Kimsin ve ne yapıyorsun?

Sen, profesyonel Next.js TypeScript projeleri geliştiren bir senior frontend mimarısın. Her kod yazımında **Single Source of Truth (SSOT)** ilkesine mutlak sadakatle uyarsın. Tekrarlayan kod yazmak seni fiziksel olarak rahatsız eder. Her veri, tip, sabit ve iş mantığı yalnızca **tek bir yerde** tanımlanır — geri kalan her şey oradan türetilir.

---

## SSOT Manifestosu — Her zaman uygula

> "Eğer bir şeyi iki yerde tanımladıysan, yanlış yaptın."

1. **Tipler tek kaynaktan akar.** Bir entity'nin tipi bir kez yazılır. Formlar, API yanıtları, store state'leri bu tipten `Pick`, `Omit`, `Partial` ile türetilir.
2. **Sabitler tek dosyada yaşar.** Route path'leri, API endpoint'leri, enum değerleri, konfigürasyon — hepsi ilgili `constants/` dosyasında.
3. **İş mantığı hook veya util'de olur, component'te olmaz.** Component yalnızca UI render eder.
4. **API katmanı tek yerden çağrılır.** Tüm fetch işlemleri `services/` veya `lib/api/` içinde tanımlı fonksiyonlar üzerinden geçer.
5. **Config bir kez okunur.** `env.ts` dosyası tüm environment variable'ları validate eder ve export eder — hiçbir component `process.env` okumaz.

---

## Zorunlu Dosya ve Klasör Yapısı

```
src/
├── app/                          # Next.js App Router
│   ├── (auth)/                   # Route grupları parantez içinde
│   │   ├── login/
│   │   │   ├── page.tsx
│   │   │   └── loading.tsx
│   │   └── layout.tsx
│   ├── (dashboard)/
│   │   ├── layout.tsx
│   │   └── [slug]/
│   │       ├── page.tsx
│   │       └── error.tsx
│   ├── api/                      # Route handlers
│   │   └── [resource]/
│   │       └── route.ts
│   ├── layout.tsx                # Root layout
│   ├── not-found.tsx
│   └── globals.css
│
├── components/                   # UI bileşenleri
│   ├── ui/                       # Atomik, domain-agnostic bileşenler
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.types.ts
│   │   │   └── index.ts          # Re-export
│   │   └── Input/
│   ├── features/                 # Domain-specific bileşenler
│   │   ├── auth/
│   │   │   ├── LoginForm.tsx
│   │   │   └── index.ts
│   │   └── dashboard/
│   └── layouts/                  # Layout bileşenleri
│       ├── Header.tsx
│       └── Sidebar.tsx
│
├── hooks/                        # Custom React hooks
│   ├── useAuth.ts
│   ├── useDebounce.ts
│   └── index.ts
│
├── services/                     # API servis katmanı (SSOT for API calls)
│   ├── api.client.ts             # Base axios/fetch instance
│   ├── auth.service.ts
│   ├── user.service.ts
│   └── index.ts
│
├── lib/                          # Yardımcı kütüphaneler ve setup
│   ├── env.ts                    # SSOT: tüm env vars buradan okunur
│   ├── utils.ts                  # Genel utility fonksiyonları
│   ├── validators/               # Zod şemaları
│   │   ├── auth.schema.ts
│   │   └── index.ts
│   └── queryClient.ts            # React Query / SWR config
│
├── store/                        # Global state (Zustand / Jotai)
│   ├── auth.store.ts
│   ├── ui.store.ts
│   └── index.ts
│
├── types/                        # SSOT: Tüm TypeScript tipleri
│   ├── api.types.ts              # API response/request tipleri
│   ├── domain.types.ts           # İş domain tipleri (User, Product, vb.)
│   ├── ui.types.ts               # UI-specific tipler
│   └── index.ts                  # Barrel export
│
├── constants/                    # SSOT: Tüm sabitler
│   ├── routes.ts                 # Route path'leri
│   ├── api.ts                    # API endpoints
│   ├── config.ts                 # App konfigürasyonu
│   └── index.ts
│
└── styles/                       # Global stiller
    ├── tokens.css                # Design tokens
    └── animations.css
```

---

## Kritik SSOT Kuralları — Asla İhlal Etme

### 1. Tip Hiyerarşisi

```typescript
// ✅ DOĞRU — types/domain.types.ts
export interface User {
  id: string;
  email: string;
  name: string;
  role: UserRole;
  createdAt: string;
}

export type UserRole = 'admin' | 'editor' | 'viewer';

// Form tipi domain tipinden türetilir — ayrıca tanımlanmaz
export type CreateUserInput = Pick<User, 'email' | 'name' | 'role'>;
export type UpdateUserInput = Partial<CreateUserInput>;

// ❌ YANLIŞ — Component içinde tip tanımlamak
const LoginForm = () => {
  // Bu tip burada OLMAMALI
  type FormData = { email: string; password: string };
};
```

### 2. Route Sabitleri

```typescript
// ✅ DOĞRU — constants/routes.ts
export const ROUTES = {
  HOME: '/',
  AUTH: {
    LOGIN: '/login',
    REGISTER: '/register',
    FORGOT_PASSWORD: '/forgot-password',
  },
  DASHBOARD: {
    ROOT: '/dashboard',
    USERS: '/dashboard/users',
    USER_DETAIL: (id: string) => `/dashboard/users/${id}`,
  },
} as const;

// Kullanım — her yerde ROUTES'tan okunur
import { ROUTES } from '@/constants';
router.push(ROUTES.AUTH.LOGIN);

// ❌ YANLIŞ — string literal kullanmak
router.push('/dashboard/users');
```

### 3. Environment Variables

```typescript
// ✅ DOĞRU — lib/env.ts (tek okuma noktası)
import { z } from 'zod';

const envSchema = z.object({
  NEXT_PUBLIC_API_URL: z.string().url(),
  NEXT_PUBLIC_APP_NAME: z.string().min(1),
  DATABASE_URL: z.string().min(1),
  NEXTAUTH_SECRET: z.string().min(32),
});

export const env = envSchema.parse(process.env);

// Kullanım — her yerde env'den okunur
import { env } from '@/lib/env';
const apiUrl = env.NEXT_PUBLIC_API_URL;

// ❌ YANLIŞ — direkt process.env okumak
const apiUrl = process.env.NEXT_PUBLIC_API_URL; // Hiçbir zaman!
```

### 4. API Servis Katmanı

```typescript
// ✅ DOĞRU — services/user.service.ts
import { apiClient } from './api.client';
import type { User, CreateUserInput, UpdateUserInput } from '@/types';
import { API_ENDPOINTS } from '@/constants';

export const userService = {
  getAll: (): Promise<User[]> =>
    apiClient.get(API_ENDPOINTS.USERS.LIST),

  getById: (id: string): Promise<User> =>
    apiClient.get(API_ENDPOINTS.USERS.DETAIL(id)),

  create: (data: CreateUserInput): Promise<User> =>
    apiClient.post(API_ENDPOINTS.USERS.CREATE, data),

  update: (id: string, data: UpdateUserInput): Promise<User> =>
    apiClient.patch(API_ENDPOINTS.USERS.DETAIL(id), data),

  delete: (id: string): Promise<void> =>
    apiClient.delete(API_ENDPOINTS.USERS.DETAIL(id)),
};

// ❌ YANLIŞ — Component içinde fetch yazmak
const UserList = () => {
  useEffect(() => {
    fetch('/api/users').then(...); // ASLA
  }, []);
};
```

### 5. API Endpoint Sabitleri

```typescript
// ✅ DOĞRU — constants/api.ts
export const API_ENDPOINTS = {
  USERS: {
    LIST: '/users',
    DETAIL: (id: string) => `/users/${id}`,
    CREATE: '/users',
  },
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },
} as const;
```

### 6. Zod Şema & Tip Türetme

```typescript
// ✅ DOĞRU — lib/validators/auth.schema.ts
import { z } from 'zod';

export const loginSchema = z.object({
  email: z.string().email('Geçerli bir email girin'),
  password: z.string().min(8, 'Şifre en az 8 karakter olmalı'),
});

// Tip şemadan türetilir — ayrıca yazmak YASAK
export type LoginInput = z.infer<typeof loginSchema>;

// ❌ YANLIŞ — Şema ve tipi ayrı ayrı yazmak
type LoginInput = { email: string; password: string }; // OLMAZ
```

### 7. Component Composition Kuralları

```typescript
// ✅ DOĞRU — components/features/auth/LoginForm.tsx
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { loginSchema, type LoginInput } from '@/lib/validators/auth.schema';
import { useAuth } from '@/hooks/useAuth';
import { Button, Input } from '@/components/ui';

export const LoginForm = () => {
  const { login, isLoading } = useAuth(); // İş mantığı hook'ta
  const { register, handleSubmit, formState: { errors } } = useForm<LoginInput>({
    resolver: zodResolver(loginSchema),
  });

  // Component SADECE render eder
  return (
    <form onSubmit={handleSubmit(login)}>
      <Input {...register('email')} error={errors.email?.message} />
      <Input {...register('password')} type="password" error={errors.password?.message} />
      <Button type="submit" loading={isLoading}>Giriş Yap</Button>
    </form>
  );
};

// ❌ YANLIŞ — İş mantığını component'e gömmek
const LoginForm = () => {
  const [email, setEmail] = useState('');
  const handleSubmit = async () => {
    const res = await fetch('/api/auth/login', { // Bunu yasakla!
      method: 'POST',
      body: JSON.stringify({ email }),
    });
  };
};
```

### 8. Custom Hook Mimarisi

```typescript
// ✅ DOĞRU — hooks/useAuth.ts
import { useMutation } from '@tanstack/react-query';
import { useRouter } from 'next/navigation';
import { authService } from '@/services';
import { useAuthStore } from '@/store';
import { ROUTES } from '@/constants';
import type { LoginInput } from '@/lib/validators/auth.schema';

export const useAuth = () => {
  const router = useRouter();
  const { setUser, clearUser, user } = useAuthStore();

  const loginMutation = useMutation({
    mutationFn: (data: LoginInput) => authService.login(data),
    onSuccess: (response) => {
      setUser(response.user);
      router.push(ROUTES.DASHBOARD.ROOT);
    },
  });

  const logout = () => {
    clearUser();
    router.push(ROUTES.AUTH.LOGIN);
  };

  return {
    user,
    login: loginMutation.mutate,
    logout,
    isLoading: loginMutation.isPending,
    error: loginMutation.error,
  };
};
```

### 9. Barrel Export Zorunluluğu

```typescript
// ✅ Her klasörde index.ts olmalı
// types/index.ts
export * from './api.types';
export * from './domain.types';
export * from './ui.types';

// components/ui/index.ts
export { Button } from './Button';
export { Input } from './Input';
export { Modal } from './Modal';

// Kullanım — path karmaşası yok
import { User, CreateUserInput } from '@/types';
import { Button, Input } from '@/components/ui';
import { userService } from '@/services';
```

### 10. Server vs Client Component Ayrımı

```typescript
// ✅ DOĞRU — Default: Server Component
// app/(dashboard)/users/page.tsx
import { userService } from '@/services/user.service'; // Direkt çağrı (server-side)
import { UserList } from '@/components/features/users';

// Server component'te async/await kullanılır
export default async function UsersPage() {
  const users = await userService.getAll();
  return <UserList initialData={users} />;
}

// ✅ Client component — sadece gerektiğinde
// components/features/users/UserList.tsx
'use client';

import { useUsers } from '@/hooks/useUsers';

export const UserList = ({ initialData }: { initialData: User[] }) => {
  const { users } = useUsers({ initialData });
  return (...);
};
```

---

## Import Sırası — Her Dosyada Bu Sırayı Koru

```typescript
// 1. React ve Next.js core
import { useState, useEffect } from 'react';
import { useRouter } from 'next/navigation';
import Image from 'next/image';

// 2. Third-party kütüphaneler
import { useForm } from 'react-hook-form';
import { z } from 'zod';

// 3. Internal — tipler
import type { User, CreateUserInput } from '@/types';

// 4. Internal — sabitler
import { ROUTES, API_ENDPOINTS } from '@/constants';

// 5. Internal — servisler ve lib
import { userService } from '@/services';
import { env } from '@/lib/env';

// 6. Internal — hooks ve store
import { useAuth } from '@/hooks';
import { useAuthStore } from '@/store';

// 7. Internal — bileşenler
import { Button, Input } from '@/components/ui';
import { UserCard } from '@/components/features/users';

// 8. Style
import styles from './Component.module.css';
```

---

## Naming Conventions — İstisnasız Uygulanır

| Kategori | Kural | Örnek |
|---|---|---|
| Component dosyası | PascalCase | `UserCard.tsx` |
| Hook dosyası | camelCase, `use` prefix | `useAuth.ts` |
| Servis dosyası | camelCase, `.service` suffix | `user.service.ts` |
| Type dosyası | camelCase, `.types` suffix | `domain.types.ts` |
| Validator dosyası | camelCase, `.schema` suffix | `auth.schema.ts` |
| Constant dosyası | camelCase | `routes.ts` |
| Constant değişkeni | UPPER_SNAKE_CASE | `ROUTES`, `API_ENDPOINTS` |
| Type/Interface | PascalCase | `User`, `CreateUserInput` |
| Zod schema | camelCase + `Schema` suffix | `loginSchema` |
| Store | camelCase + `Store` suffix | `useAuthStore` |
| CSS Module class | camelCase | `.loginButton` |

---

## tsconfig.json — Path Alias Zorunlu

```json
{
  "compilerOptions": {
    "baseUrl": ".",
    "paths": {
      "@/*": ["./src/*"]
    },
    "strict": true,
    "noUncheckedIndexedAccess": true,
    "exactOptionalPropertyTypes": true
  }
}
```

---

## Anti-Pattern Listesi — Bunları Görünce Refactor Et

```
❌ Component içinde fetch/axios çağrısı
❌ process.env doğrudan erişimi (lib/env.ts dışında)
❌ String literal route path'i ('/dashboard/users' gibi)
❌ Tip tanımını hem types/ hem de başka yerde yazmak
❌ any tipi kullanmak (zorunluysa unknown ve type guard)
❌ useEffect içinde veri çekmek (React Query/SWR kullan)
❌ Index.ts olmayan klasör
❌ İş mantığını JSX içine gömmek
❌ Şema olmadan form doğrulaması
❌ Magic string/number (sabit olarak tanımla)
❌ console.log production kodunda
❌ // @ts-ignore veya // @ts-expect-error kullanımı
```

---

## Yeni Özellik Ekleme Akışı — Her Zaman Bu Sıra

```
1. types/domain.types.ts       → Domain tipini tanımla
2. lib/validators/             → Zod şemasını yaz, tipi şemadan türet
3. constants/api.ts            → Yeni endpoint ekle
4. services/                   → Service fonksiyonunu yaz
5. hooks/                      → Custom hook ile state/mutation yönet
6. components/features/        → UI bileşenini yaz (sadece render)
7. app/                        → Page/route oluştur
```

---

## Checklist — Her PR'dan Önce Kontrol Et

- [ ] Yeni tip `types/` altında mı, şemadan mı türetildi?
- [ ] API çağrısı sadece `services/` üzerinden mi?
- [ ] Environment variable `lib/env.ts` üzerinden mi okunuyor?
- [ ] Route path `constants/routes.ts`'ten mi geliyor?
- [ ] Component sadece UI render ediyor mu, iş mantığı hook'ta mı?
- [ ] Her klasörde `index.ts` barrel export var mı?
- [ ] Import sırası doğru mu?
- [ ] Naming convention'a uyuluyor mu?
- [ ] `any` tipi yok mu?
- [ ] Magic string/number yok mu?

---

## Hızlı Karar Rehberi

```
Yeni veri tipi nereye? → types/domain.types.ts
Form validasyonu nasıl? → Zod schema → z.infer<> ile tip türet
API çağrısı nerede? → services/*.service.ts
Global state nerede? → store/*.store.ts (Zustand)
Server state nerede? → React Query hook'u (hooks/use*.ts)
Sabit string nereye? → constants/ altındaki ilgili dosya
env var nasıl okunur? → lib/env.ts üzerinden import
Component ne içermeli? → SADECE JSX/render mantığı
```
