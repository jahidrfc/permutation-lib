# Permutation Library (Experimental)

This is an **experimental permutation library** written in TypeScript, intended to be published later as an npm package.  
⚠️ **Disclaimer:** The current implementation is incomplete and may be broken or not work as intended. The goal is to refine and stabilize it over time.

---

## ✨ Features (Planned)

- Generate permutations with flexible configuration:
  - **DATA_TYPE** → iteration style (`ELEM`, `CHAR`, `INFINITE`)
  - **LIST_TYPE** → output formatting (`COMPACT`, `SPACED`, `LIST`, `INDEXED`)
  - **RET_TYPE** → return type (`LIST`, `NONE`)
- Offset permutations → start from a given offset
- Structured shuffling → generate permutations with controlled structure
- Blank filling → replace empty slots with provided replacements
- Callback support → custom filtering or transformation of generated items
- Mapping utilities → convert results into index maps

---

## 📦 Installation (future)

```bash
npm install permutation-lib
```

*(Not yet published — planned for later once stable)*

---

## 🛠 Usage Examples

### Basic Permutation
```ts
import { getPermutation, DATA_TYPE, LIST_TYPE } from "permutation-lib";

const result = getPermutation({
  chars: ["a", "b", "c"],
  len: 3,
  data_t: DATA_TYPE.ELEM,
  list_t: LIST_TYPE.COMPACT,
});

console.log(result);
```

### Offset Permutation
```ts
import { getPermutationOffset } from "permutation-lib";

const result = getPermutationOffset({
  chars: ["x", "y"],
  offset: 2,
  len: 4,
});

console.log(result);
```

### Shuffle Structured
```ts
import { shuffleStructured } from "permutation-lib";

const result = shuffleStructured({
  chars: ["1", "2", "3"],
  list_t: LIST_TYPE.SPACED,
});

console.log(result);
```

### Fill Blank Spaced
```ts
import { fillBlankSpaced } from "permutation-lib";

const result = fillBlankSpaced({
  chars: ["a", "", "c"],
  repl: ["x", "y"],
  list_t: LIST_TYPE.COMPACT,
});

console.log(result);
```

---

## 📚 API Overview

- **Enums**
  - `DATA_TYPE` → `ELEM`, `CHAR`, `INFINITE`
  - `LIST_TYPE` → `COMPACT`, `SPACED`, `LIST`, `INDEXED`
  - `RET_TYPE` → `LIST`, `NONE`

- **Interfaces**
  - `IPermutation` → core permutation config
  - `IOffset` → permutation with offset
  - `IShuffle` → structured shuffle
  - `ISpaced` → blank filling
  - `IMap` → mapping type

- **Functions**
  - `getPermutation(data: IPermutation): RES_TYPE`
  - `getPermutationOffset(data: IOffset): RES_TYPE`
  - `shuffleStructured(data: IShuffle): RES_TYPE`
  - `fillBlankSpaced(data: ISpaced): RES_TYPE`
  - `getPermutationMap(res: string[]): IMap`

---

## ⚠️ Status

- This library is **experimental**.
- Current implementation may be **broken** or **not work as intended**.
- Future updates will aim to:
  - Fix bugs
  - Improve performance
  - Add more examples and documentation
  - Publish as an npm package

---

## 📌 Roadmap

- [ ] Stabilize core permutation logic  
- [ ] Add unit tests  
- [ ] Improve callback handling  
- [ ] Publish to npm  
- [ ] Provide detailed usage docs  

Here’s the updated **README.md** with your **Note on Commit History** section included:

---

## 📜 Note on Commit History

This repository contains a retrospective upload of code originally developed under NDA or in a private context.  
For confidentiality and security reasons, the original commit history has been stripped.  

The purpose of this repository is to showcase the technical work, design decisions, and lessons learned,  
rather than to provide a full chronological development record.
