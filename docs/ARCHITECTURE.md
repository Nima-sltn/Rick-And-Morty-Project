# Comprehensive Architecture Documentation

## Overview

The Rick and Morty Explorer follows a strict **Domain-Driven Design (DDD)** approach combined with modern React patterns to deliver a scalable, resilient, and enterprise-grade frontend application.

---

## 🏛️ High-Level Layered Architecture

```mermaid
graph TB
    UI[Presentation / UI Layer]
    State[Application State Layer]
    Domain[Domain Business Layer]
    Infrastructure[Infrastructure Layer]
    Data[Data Layer]

    UI --> State
    State --> Domain
    Domain --> Infrastructure
    Infrastructure --> Data

    subgraph "UI Layer"
        Components[React 18 Components]
        Views[Character, Episode & Location Views]
        CommandPalette[Spotlight Command Palette]
        Modals[Accessible Modal Dialogs]
    end

    subgraph "Application State Layer"
        ZustandStore[Zustand Store<br/>Filters, Audio, Comparison, Searches]
        ReactQuery[React Query v5<br/>Server State Caching & Deduplication]
    end

    subgraph "Domain Layer"
        Characters[Character Domain<br/>Hooks, Services, Types]
        Episodes[Episode Domain<br/>Hooks, Services, Types]
        Locations[Location Domain<br/>Hooks, Services, Types]
    end

    subgraph "Infrastructure Layer"
        AxiosService[Axios Client with Interceptors]
        WebAudio[Procedural Web Audio Engine]
        ServiceWorker[PWA Service Worker Cache]
        StorageUtil[Safe LocalStorage Adapter]
    end

    subgraph "Data Layer"
        RickMortyAPI[Rick & Morty REST API]
        BrowserStorage[Browser IndexedDB / Cache / LocalStorage]
    end
```

---

## 📁 Clean Domain-Driven Directory Layout

```
src/
├── domains/                         # Business Domain Modules
│   ├── characters/                 # Character Bounded Context
│   │   ├── components/             # CharacterCard, CharacterDetail, CharacterList, CharacterCompareModal
│   │   ├── hooks/                  # useCharacters, useInfiniteCharacters, useCharacter
│   │   ├── services/               # character.service.ts
│   │   └── index.ts                # Public Domain Barrel Export
│   ├── episodes/                   # Episode Bounded Context
│   │   ├── components/             # EpisodeList
│   │   ├── hooks/                  # useEpisodes, useEpisode
│   │   ├── services/               # episode.service.ts
│   │   └── index.ts                # Public Domain Barrel Export
│   └── locations/                  # Location Bounded Context
│       ├── components/             # LocationDetailModal
│       ├── hooks/                  # useLocations, useLocation
│       ├── services/               # location.service.ts
│       ├── types/                  # location.types.ts
│       └── index.ts                # Public Domain Barrel Export
├── shared/                         # Shared Kernel & Cross-Cutting Infrastructure
│   ├── components/                 # Atomic UI (Navbar, SearchBar, FilterBar, Modal, Skeleton, PortalAnimation, ErrorBoundary)
│   ├── hooks/                      # Generic hooks (useLocalStorage, useDebounce, useI18n, useInfiniteQuery, useOptimisticUpdate)
│   ├── i18n/                       # Type-safe translations (English, Spanish)
│   ├── providers/                  # QueryProvider (React Query v5), ThemeProvider (Dark/Light)
│   ├── services/                   # api.service.ts (Axios HTTP client)
│   ├── stores/                     # useAppStore.ts (Zustand Global State)
│   ├── types/                      # api.types.ts, ui.types.ts
│   ├── utils/                      # sound.utils.ts (Web Audio), storage.utils.ts, format.utils.ts
│   └── index.ts                    # Shared Barrel Export
├── App.tsx                         # Master App Layout & State Wiring
└── main.tsx                        # Bootstrap & PWA Service Worker Registration
```

---

## 🔄 State Management Architecture

The architecture maintains a strict separation between **Server State** and **Client/UI State**:

```mermaid
flowchart TD
    UserAction[User Interacts with UI] --> StateDecision{State Classification}
    
    StateDecision -->|Client / Session State| Zustand[Zustand Global Store]
    StateDecision -->|Server / Remote State| ReactQuery[React Query v5 Cache]

    Zustand -->|Sound Settings| SoundEngine[Web Audio FX Engine]
    Zustand -->|Filters & Comparison| UIUpdate[Instant UI Re-render]
    Zustand -->|Recent Searches| LocalStorage[(LocalStorage)]

    ReactQuery -->|Stale While Revalidate| CacheCheck{In Cache & Fresh?}
    CacheCheck -->|Yes| ImmediateData[Serve Instant Cache]
    CacheCheck -->|No / Stale| FetchService[Call Domain Service]
    FetchService --> AxiosClient[Axios API Client]
    AxiosClient --> RemoteAPI[Rick & Morty API]
    RemoteAPI --> UpdateCache[Update React Query Cache]
```

### 1. Server State: React Query v5
- **Deduplication**: Simultaneous requests for identical character IDs share a single HTTP request.
- **Stale Time**: 5 minutes default; character details cached for 10 minutes.
- **Garbage Collection**: 10 minutes inactive cache retention.
- **Query Key Factories**:
  ```typescript
  export const characterKeys = {
    all: ["characters"] as const,
    lists: () => [...characterKeys.all, "list"] as const,
    list: (filters: SearchFilters) => [...characterKeys.lists(), filters] as const,
    details: () => [...characterKeys.all, "detail"] as const,
    detail: (id: number) => [...characterKeys.details(), id] as const,
  };
  ```

### 2. Client State: Zustand with Persistence
- Manages audio mute state, active facet filters, character comparison slots, and recent searches.
- Uses partial persistence so only user preferences (sound, recent searches, language) persist to localStorage, keeping transient UI states clean.

---

## 🛡️ Error Boundary & Resilience Strategy

```mermaid
sequenceDiagram
    autonumber
    actor User
    participant Component as React Component
    participant Hook as useCharacters Hook
    participant Service as CharacterService
    participant API as ApiService
    participant EB as ErrorBoundary Fallback

    User->>Component: Mounts or changes filter
    Component->>Hook: Trigger query
    Hook->>Service: getCharacters(filters)
    Service->>API: get("/character", params)
    alt Network or 5xx Error
        API-->>Service: Reject with Error(message)
        Service-->>Hook: Propagate error state
        Hook-->>Component: isError = true
        Component->>EB: Render inline fallback or ErrorBoundary UI
        EB-->>User: Display user-friendly error with retry button
    else 200 OK
        API-->>Service: Return parsed JSON
        Service-->>Hook: Return typed ApiResponse
        Hook-->>Component: Render characters
        Component-->>User: Display character cards
    end
```

---

## 🔊 Procedural Web Audio Engine Architecture

```mermaid
flowchart LR
    Trigger[UI Event: Portal / Favorite / Filter] --> MuteCheck{Sound Enabled?}
    MuteCheck -->|No| Suppress[Silent Return]
    MuteCheck -->|Yes| AudioContext[AudioContext API]
    
    AudioContext --> Oscillator[OscillatorNode<br/>Sawtooth / Sine / Square]
    Oscillator --> BiquadFilter[BiquadFilterNode<br/>Resonant Lowpass]
    BiquadFilter --> GainNode[GainNode<br/>Exponential Volume Envelope]
    GainNode --> Speakers[AudioDestinationNode (Speakers)]
```

Zero external media files are downloaded over the network, guaranteeing zero 404s, instant playback, zero bandwidth overhead, and complete offline availability.
