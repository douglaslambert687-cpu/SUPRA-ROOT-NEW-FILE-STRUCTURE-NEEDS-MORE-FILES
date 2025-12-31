# Ascend Supra — Filesystem Anchor (CANON)

## Status
**CANONICAL — REQUIRED FOR ALL COPILOT AND HUMAN WORK**

---

## Purpose

This document defines the **single authoritative filesystem anchor** for the Ascend Parent UI.

It exists to prevent:
- Path guessing
- Duplicate or phantom architecture
- Copilot hallucination
- Editing inactive or legacy folders
- Time loss due to wrong root assumptions

No development may proceed without first confirming this anchor.

---

## Authoritative Parent App Root

The **only valid Ascend Parent App root** is:


Any folder not meeting **all three** criteria is **not** the Parent App, regardless of name.

---

## Source Root (All Parent UI Work)

All Ascend Parent UI development occurs **relative to**:


Copilot must treat this directory as the **root (`/`) for all path resolution**.

---

## Verified Structure (Current State)

As of verification, the Parent App `src/` directory contains:

