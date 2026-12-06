# Stage topic update — 2026-12-06

Rollback baseline: `adcdfcd436ffcfc646f23886768f04085a157731`.

## Scope

Update the presentation of Stages 8–10 while retaining the 12 stage slots, internal
quest IDs, saved completion fields, rewards, access rules and Apps Script endpoint.
Stages 7, 11 and 12 already match the approved titles. The user confirmed there are
no completion records for the unpublished Stages 7–12. No migration or account
reset is needed. No release-flag changes are part of this update.

Quiz questions, options, correct answers, explanations, lecture notes and learning
Google Sheets are explicitly deferred to a later task. Only NPC names and journal/
dialog display titles are overridden for the new themes. The old embedded practice
questions are retained pending content authoring; review them and Quiz_08–10 before
publishing the new themes. Server translation support remains Stage 1–6.

## Current mapping

| Stage | Title | Quest ID | Background | Gateway |
|---|---|---:|---|---|
| 1 | 결정 동굴 | 3 | stages/stage-1.webp | gateways-v4/stage-1.webp |
| 2 | 에너지 밴드 계곡 | 4 | stages/stage-3.webp | gateways-v4/stage-2.webp |
| 3 | 캐리어 습지 | 5 | stages/stage-4.webp | gateways-v4/stage-3.webp |
| 4 | 드리프트 협곡 | 7 | stages/stage-6.webp | gateways-v4/stage-4.webp |
| 5 | 확산 사막 | 8 | stages/stage-7.webp | gateways-v4/stage-5.webp |
| 6 | FET 정글 | 13 | stages/stage-11.webp | gateways-v4/stage-7.webp |
| 7 | BJT 오션 | 10 | stages/stage-10.webp | gateways-v4/stage-6.webp |
| 8 | 게이트 혁신 도시 | 11 | stages-v3/stage-9.webp | gateways-v4/stage-9.webp |
| 9 | 기억의 영속성 | 6 | stages-v3/stage-10.webp | gateways-v4/stage-10.webp |
| 10 | 기억의 전환 지대 | 9 | stages-v4/memory-transition-20261206.webp | gateways-v5/memory-transition-20261206.webp |
| 11 | 전력 반도체 요새 | 14 | stages-v3/stage-11.webp | gateways-v4/stage-11.webp |
| 12 | 첨단 패키징 공장 | 12 | stages-v3/stage-12.webp | gateways-v4/stage-12.webp |

Paths in the table are relative to `public/`. Theme assets use explicit mappings;
their historical filenames are not student-facing stage numbers. The gate-city
doorway backing polygon follows its sprite to Stage 8.

NPCs: Stage 8 도시의 게이티, Stage 9 기억의 메모, Stage 10 전환의 스위치.
Their costumes follow the new city/archive/research themes. Help, mini-map, portal,
book and stage labels read the shared stage definitions.

## New artwork

Generated with the built-in image_gen tool (not CLI), then resized/compressed to
WebP for game delivery. Artwork is atmospheric, not a scientific device diagram.

- `public/stages-v4/memory-transition-20261206.webp`: 1536×1024 background.
- `public/gateways-v5/memory-transition-20261206.webp`: 256×256 RGBA gateway.

Background geometry preserves the central vertical path and horizontal path at
y=500, with clear NPC, book, PC and experiment locations. The gateway's outside
margin is transparent and its open doorway has a dark opaque interior.

### Background prompt

Use case: stylized-concept. Asset type: production RPG map background for Doping Heroes, Stage 10 '기억의 전환 지대' (Memory Transition Zone). Input image is a STYLE AND WALKWAY LAYOUT reference, not the subject to copy. Generate one new 1536x1024 detailed top-down 3/4 pixel-art RPG environment matching the reference's scale, crisp pixel clusters, ornate small details, lighting and camera. Theme: a mysterious emerging-memory research sanctuary of dark metal, stone and glowing switching chambers, visually DISTINCT from the reference's library: no bookshelves. Four rich quadrants around a completely clear stone crossroad: narrow glowing conductive filaments inside copper-framed pillars; layered magnetic ring chambers; opposing luminous polarization crystals; ordered crystalline and irregular glasslike memory sculptures. These are atmospheric fantasy architecture, NOT labeled scientific diagrams. Navy charcoal structures, restrained teal and amber cores, small violet accents, a few plants; finely detailed, inviting and readable. CRITICAL GAMEPLAY LAYOUT: preserve the reference walkway geometry exactly. Straight clear vertical walkway centered x=768, approximately x=680..856, from top edge to bottom edge; horizontal clear walkway centered y=500, approximately y=430..570, runs all the way across; open circular intersection radius ~150 at (768,500). Keep all pillars, ornament, ledges and machines outside those walkable strips. These strips must be level walkable floor, with no holes, barriers, large decorations or stairs blocking them. Empty locations for later overlays at (396,515), (1140,515), (768,500), and (768,872). Background only: absolutely no people, NPCs, text, letters, numbers, labels, interface, captions, signs, watermarks or border. High quality 32-bit fantasy pixel-game artwork, not a smooth 3D render.

### Gateway prompt

Use case: stylized-concept. Asset type: ONE isolated gateway sprite for the existing pixel-art RPG Doping Heroes, Stage 10 Memory Transition Zone. Input image is a STYLE/SCALE/FRAMING reference, not a subject to duplicate. Create a new gateway for an emerging-memory research sanctuary: dark navy metal and charcoal stone, copper-gold wiring, one small cyan switching core and one amber switching core in opposing pillars, a compact layered memory-chip crown with tiny violet crystals. Clear distinctive silhouette; looks different from an old library gate and from a white futuristic city gate. Match reference's detailed pixel art, front-facing with slight top-down RPG angle. Symmetric visibly OPEN WALKABLE central doorway; doorway interior must be opaque nearly black, not transparent. All decorative objects attached to the gate, no floating extras. Square 1024x1024 canvas, sprite centered and occupying central 84% width and 88% height, feet around y=92%; generous genuinely transparent margin around it. Strong readable silhouette downscaled to 112x112. TRUE RGBA transparent background, no checkerboard and no solid backdrop. No scenery, people, text, letters, numbers, labels, UI, logos, watermark, border, or shadow outside the sprite.

## Validation and deployment

Local validation passed: all 199 existing tests; 40 body/hair/outfit combinations,
41 equipment variants; TypeScript and production build. A separate before/after
comparison confirmed all 12 internal quest IDs match the unchanged v25 server,
all embedded question/answer/explanation/reward fields are identical, and the
authentication, save, release, experiment and lecture source files are unchanged.

Run the existing unit tests, character asset checker and TypeScript/Vite build.
Verify client stage quest IDs match the unchanged v25 server and that the first
six stages retain their original definitions and learning content. Compare
pre/post embedded question fields separately from presentation labels.

Deploy through the existing main-branch GitHub Pages workflow. Apps Script does
not need a new version. Revert this theme commit to restore the previous visuals;
do not restore or reset student sheets.

