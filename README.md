# HI03H05_L02_S05 · विराम चिह्न: पहचानिए और सुधारिए (SwiftPAL FLN game)

Built in the **बिन्दु और चंद्र बिन्दु** / **विशेषण** structure: same engine, meadow landing, blue tutorial frame,
sky for the guided screens, phase gates, lip-synced celebration, full-screen game. The content (every screen, sentence,
spoken line and the helicopter game's design) is the moti build's from `Downloads/HI03H05_L02_S05` (2026-12-07),
kept in `_masters/docs/moti_build/`.

```
HI03H05_L02_S05/        the game - the only folder that is deployed (vercel.json outputDirectory)
  index.html            page + engine + lesson data (card JSON inlined) - ONE html
  card.json             the same lesson data
  assets/Images         pictures (WebP)          assets/Audio   voice + sounds
  assets/UI             Swiftee, buttons, celebration
  Swiftee_Chinh_Udaan/  the helicopter game (its own index.html + assets), played inside GAME
_tools/   _masters/   _backup/          dev-side only (not deployed)
VO_Manifest_HI03H05_L02_S05.xlsx        every spoken line, its clip id, duration, placeholder or recorded
VO_To_Record_HI03H05_L02_S05.xlsx       the lines still to record
```

## Flow (landing + 14 screens)
| Phase | Screens |
|---|---|
| landing | three birds on a branch, each with its board: ? । , (names said in turn) |
| «चलिए, शुरू करें!» | T1 पूर्ण विराम · T1B प्रश्नवाचक चिह्न · T1C अल्प विराम (CHINH_MEET: picture, example, the mark drops in) |
| «चलिए, साथ में करें!» | G1 G1B G2 (drag the mark into the gap) · G4 (three sentences, each mark once) · T2 (demo: fix a wrong mark) · G3 G3B G3C (tap the wrong mark, choose) · G5 (paragraph, three errors) · GAME «Swiftee की चिह्न-उड़ान» · CEL |

Hints on every guided item: 1 shake + hint1 · 2 the spoken clue (cue words turn orange) · 3 the answer glows, the
rest lock, Swiftee's hand points; no praise after a Hint-3 finish.

**The helicopter game** (`_tools/game/`): part 1, the village (गाँव · नदी · स्कूल): fly with ◀ ▲ ▼ ▶ (or the arrow keys);
a mark comes down the rope; «गिराइए ⬇» (Space) drops it on a sentence that needs it (6 sentences). Hovering 2 s over a
sentence reads it; an edge arrow points to the sentences when none is in view. Part 2, the city: each sentence has a wrong
mark; «उठाइए ⬆» (Enter) pulls it out, choose the right mark, «गिराइए» (4 sentences). Then the helicopter lands and the
lesson's आगे opens (`swiftee:game_done`).

## Commands
- **Run:** `cd HI03H05_L02_S05 && python3 -m http.server 8770`, open http://127.0.0.1:8770/ (`?slide=N` jumps to a screen). Open over http, not by double-clicking.
- **Rebuild everything:** `_tools/rebuild.sh` (game -> engine inject -> lesson build -> placeholder VO -> rebuild).
- **Change a lesson screen or spoken line:** `_tools/content_HI03H05_L02_S05.json`, then `_tools/rebuild.sh`.
- **Change the game's sentences or lines:** `_tools/game/make_game.py` (the single source of its words); its look and play: `_tools/game/_source/chinh_udaan.html`. Never edit the generated `Swiftee_Chinh_Udaan/index.html`.
- **Engine:** `_tools/engine/` = the बिन्दु / विशेषण engine. This lesson's own screens: `chinh_modules.js` + `chinh_styles.css` (injected by `inject_train.py`).
- **Recording VO:** copy the studio file to `HI03H05_L02_S05/assets/Audio/<clip id>.ogg`, delete that id from `_tools/_placeholder_vo.txt`, run `_tools/rebuild.sh`, then `python3 _tools/make_vo_manifest.py`. Game lines: `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Audio/vo_gm_<key>.ogg`, ids in `_tools/game/_vo_script.json`, placeholders in `_tools/game/_placeholder_vo.txt`.
- **Pictures:** `_tools/art/cut_from_deck.py` cuts them out of the review deck (`_masters/docs/HI03H05_L02_S05_Built_Review.pptx`). A drawn picture dropped into `assets/Images/<key>.webp` (or .png, converted on the next build) replaces a cut.

## Final art: `Asset_Prompts_HI03H05_L02_S05.xlsx` (+ `.md`)
46 rows, each a file the code already reads — 12 lesson pictures (all 16:9, + `bg_sky`), 3 landing birds, 25 game
sprites, the game's title sticker, 5 game sounds — each with a copy-paste prompt (the विशेषण sheet's style blocks).
Drop a finished PNG in the folder on its row under the same name and run `_tools/rebuild.sh`:
- white backgrounds are cut out automatically (`_tools/art/cutout.py`; the cloud is made on light blue instead);
- PNG -> WebP; the lesson uses a picture by its name; the game uses every sprite listed in `assets/Art`
  (make_game.py writes the list) and still draws in code whatever has not arrived;
- `_tools/art/cut_from_deck.py` never overwrites a finished picture (only deck cuts, listed in `_masters/images/from_deck/_deck_cuts.txt`; `--force` to override).
Regenerate the sheet: `python3 _tools/make_asset_prompts.py`.

## Status (2026-12-07)
- **VO: all placeholders.** The moti build's Swara clips were not in the Downloads bundle, so all 91 lesson lines and 38 game lines are macOS Lekha placeholders. `vo_game_prompt` is never played (the game speaks its own start line).
- **Pictures:** every scene picture is **16:9, 1600 × 900** WebP, as in the reference lessons. They are cut from the review deck's screen shots (the moti build's own art files were not in the bundle), so only as sharp as the deck pages; the deck's pictures were square or very wide, so a 16:9 window is taken from each (`FOCUS` in `_tools/art/cut_from_deck.py` says where). The full cuts are in `_masters/images/from_deck/`. On G3C and G3B, Swiftee's hand was painted over at the picture's lower-left corner. The landing birds are cut-outs (transparent), not scenes.
- **The helicopter game was rebuilt from its spec** (the deck's speaker notes, page 14). The original `Swiftee_Chinh_Udaan` folder was not in the bundle. New lines written for this build, for the SME to check: `vo_gm_hint3` «चमकते हुए वाक्य के ऊपर जाइए, और चिह्न गिराइए।» and `vo_gm_hint3_city` «चमकता हुआ चिह्न चुनिए, और गिराइए दबाइए।».
- **Changed from the moti build's look only:** T2, G3B and G3C no longer sit in the grid-paper card (guided screens are on the sky, as in the references); the mark's name on T1–T1C is a pill above the picture instead of the heading.
- Checked in headless Chrome: every screen renders with no console errors; G1 (wrong drop -> hint, right drop), G4 (tap a tile then a gap, each tile once), G3 (three misses -> Hint 3 palette with the glow), G5 (three fixes), the T2 demo, T1 to the end, and the whole helicopter game (wrong board, right board, village -> city, pull out, wrong choice, landing).
