# ADR 0001 — Expo/React Native native foundation

Date: 2026-12-03. Status: platform approved by founder; implementation environment only.

The founder explicitly accepted Expo/React Native in DEC-AUTO-D9EB30EB and DEC-AUTO-8F9D70DB. MASHWAR-004 prepares the environment requested in DEC-014: the existing local demo, GitHub workflow, Codex instructions and a minimal native workspace.

Use the official blank TypeScript starter in apps/mobile, with exact direct dependency versions and npm lockfile. The single welcome screen is not gameplay. iPhone/Android packaging and physical-device acceptance have not been performed. The template supports tablets; that setting is not an iPad acceptance test. Keep the legacy web demo for reference.

Unity/Unreal evaluation requested for the CTO meeting is a separate architecture discussion. Do not change engine or implement GPS, accounts, analytics, promotions or child-data collection as part of environment preparation.
