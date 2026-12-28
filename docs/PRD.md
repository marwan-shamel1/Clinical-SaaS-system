# Clinical & Pharmacy SaaS — PRD (Phase 1 baseline)

The platform connects approved pharmacy branches, clinics/doctors, patients, and platform administrators. It supports pharmacy inventory lookup, a grounded Arabic drug-information assistant with pharmacist escalation, clinic appointments, and tenant administration.

## Phase 1
Foundation only: repository structure, database schema foundation, configuration, authentication/RBAC boundaries, tenant verification and Master Drug Catalog foundations. The follow-on phases cover pharmacy inventory, RAG/handoff, clinics/appointments, and pilot hardening.

## Non-negotiable safety
The assistant is not a diagnostic or prescribing system. It must never provide dosage instructions or diagnoses, must cite every factual medical claim to approved label passages, must escalate red-flag cases before generation, and must not answer across pharmacy tenants.

## Data/stack
Node.js/Express/TypeScript/Prisma/Socket.io; React/Vite/TypeScript; PostgreSQL with RLS; Redis; private object storage; Python FastAPI internal RAG adapter wrapping the existing Qwen2.5-1.5B QLoRA model, FDA label corpus, Arabic linker, retriever, guardrails and evaluation assets.

This file is a Phase 1 working summary; the complete product decisions remain in `requirements.md` and `architecture.md` and the source PRD supplied by the owner.
