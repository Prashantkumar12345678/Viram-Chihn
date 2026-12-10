# Image + sound prompts — HI03H05_L02_S05 · विराम चिह्न: पहचानिए और सुधारिए

1. Har row ek file hai. 'PROMPT' column poora copy karke image tool (Gemini / ChatGPT / Midjourney) mein daalein.
2. Swiftee wali row (heli_swiftee) mein HI03H05_L02_S05/assets/UI/start_mascot.webp reference picture ki tarah saath mein attach karein - taaki Swiftee bilkul wahi rahe.
3. Bani hui file ka naam BILKUL wahi rakhein jo 'File name' mein hai (PNG), aur 'Folder' wale folder mein daalein.
4. Phir _tools/rebuild.sh chalayein. Build: safed background wale sprites ka background apne aap hata deta hai, PNG ko WebP banata hai, aur lesson / khel mein laga deta hai - code mein kuch nahi badalna.
5. Lesson ki saari tasveerein 16:9 (1600x900) hain. Landing ki chidiyaan aur khel ke sprites safed (#FFFFFF) background par banwayein - background apne aap kat jaata hai. Sirf 'cloud' halke neele background par (woh khud safed hai).
6. Kit ka niyam: koi bhi tasveer mein PINK rang nahi. Tasveer par koi akshar / likhawat nahi - sirf jahan row mein likha hai (landing ki takhti par chihn, helipad ka H, khel ka naam-sticker).
6b. ANIMATIONS (2 GIF sheets): 16 frame, 4x4 grid (upar ki line mein 1-4, phir 5-8 ...). Har frame mein kya badalna hai: Animation_Frames_16_HI03H05_L02_S05.xlsx. Lesson ki animation _masters/anim/ mein (sheet PNG, ya <naam>_anim.gif / .mp4); khel ki animation khel ke Art folder mein. Phir _tools/rebuild.sh - animation apne aap lag jaati hai (reduced-motion par still picture).
7. Pehle yeh banayein (sabse zaroori): Lesson Images ki 11 tasveerein (abhi deck se kaati hui dhundhli hain) aur bg_sky; phir heli_swiftee + bg_game_sky + bg_village_hills (khel ka look inhi se sabse zyada badlega); phir baaki.
8. Awaaz (VO) ki list alag hai: VO_To_Record_HI03H05_L02_S05.xlsx (lesson) aur _tools/game/_vo_script.json (khel). Abhi saari VO placeholder (Lekha) hai.
9. Yeh file _tools/make_asset_prompts.py se banti hai - koi row badalni ho to wahan badlein aur phir chalayein.

Ginti: 12 Lesson Images · 3 Landing · 25 Game Art · 1 Game UI · 14 Lesson GIF Animations · 6 Game GIF Animations · 5 SFX & Music


## Lesson Images

Lesson ki tasveerein - har ek 16:9 (1600x900), poora scene.

### 1. `bg_sky.png` — Guided screens ka halka aasmaan wala background
- **Kahan:** Saari guided screens (G1-G5) - pichhe ka background  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1920x1080 (16:9)  ·  **Background:** Full
- **Note:** Engine ise guided screens ke pichhe khud lagata hai (naam 'bg_sky' hi rakhein). Abhi wahan saada halka-neela page hai.

```
A wide, calm, sunny morning sky backdrop for a children's learning app: a clear soft light-blue sky filling the top three quarters, two or three small fluffy white clouds only near the top-left and top-right corners, a gentle warm sun glow in the top-right corner; along the bottom 15%: soft rolling green meadow hills with a few round trees, small yellow and orange wildflowers, and one or two tiny Indian village houses at the far left and far right edges. The whole CENTRE of the picture must be plain, calm sky with nothing in it - white cards, pictures and sentences are placed on top. Style: bright, friendly flat 2D cartoon background for a children's learning app (age 6-8), clean soft outlines, gentle gradients, warm saturated colours, calm and uncluttered. No pink. No text, no letters, no numbers, no watermark, no logo, no characters. Wide 16:9, 1920x1080, fills the frame edge to edge.
```

### 2. `scn_reena_school.png` — Reena school jaa rahi hai
- **Kahan:** T1 · पूर्ण विराम - «रीना रोज़ स्कूल जाती है।»  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1600x900 (16:9)  ·  **Background:** Full scene
- **Note:** Abhi review deck se kaata hua dhundhla (soft) picture hai - yeh usko badlega.

```
Reena, a happy Indian schoolgirl with two black braids tied with red ribbons, a yellow half-sleeve shirt, navy trousers, black shoes and a blue school backpack, WALKING along a light-brown village path towards a small cream village school with a red tiled roof and a small orange flag on top; green trees and a big shady tree on the left, small flowers along the path, a bright clear morning. The children look 7-9 years old, cheerful, with big friendly eyes. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: a complete little scene that fills the whole WIDE picture edge to edge (no white background, no frame), simple uncluttered background with soft colours so the main subject stands out; the main subject large and in the CENTRE, with nothing important near the edges (the picture is shown with rounded corners). Indian setting, Indian children with dark hair and brown skin, simple Indian clothes. Wide 16:9, 1600x900.
```

### 3. `scn_naam_poochna.png` — Ek bachchi doosre bachche se naam poochh rahi hai
- **Kahan:** T1B · प्रश्नवाचक चिह्न - «आपका नाम क्या है?»  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1600x900 (16:9)  ·  **Background:** Full scene
- **Note:** Abhi review deck se kaata hua dhundhla (soft) picture hai - yeh usko badlega.

```
Two Indian children meeting for the first time in a green park: a girl in a purple kurta with a small backpack and a boy in a green T-shirt and blue shorts with a backpack, facing each other; the girl is ASKING him something, one hand open towards him, a white speech bubble with three dots (no letters) above her; a small village school with a red roof far behind them, trees and flowers. The children look 7-9 years old, cheerful, with big friendly eyes. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: a complete little scene that fills the whole WIDE picture edge to edge (no white background, no frame), simple uncluttered background with soft colours so the main subject stands out; the main subject large and in the CENTRE, with nothing important near the edges (the picture is shown with rounded corners). Indian setting, Indian children with dark hair and brown skin, simple Indian clothes. Wide 16:9, 1600x900.
```

### 4. `obj_sabziyaan.png` — Tokri mein aalu, pyaaz, tamatar, gaajar
- **Kahan:** T1C · अल्प विराम - «बाज़ार से आलू, प्याज़, टमाटर और गाजर लाइए।»  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1600x900 (16:9)  ·  **Background:** Plain white (full frame)
- **Note:** Chaaron sabziyaan saaf alag dikhni chahiye - bachcha unke naam ginta hai.

```
One woven light-brown wicker basket full of vegetables: a brown potato, a purple-red onion, a shiny red tomato with its green stem and an orange carrot with green leaves - all four clearly separate and easy to name. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: the basket large and centred, on a plain soft off-white background that fills the wide frame, a soft round shadow under the basket. Wide 16:9, 1600x900.
```

### 5. `scn_suraj_ugta.png` — Sooraj ugta hua
- **Kahan:** G1 · «सूरज पूरब में उगता है।»  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1600x900 (16:9)  ·  **Background:** Full scene
- **Note:** Abhi review deck se kaata hua dhundhla (soft) picture hai - yeh usko badlega.

```
A big golden sun RISING over soft green rolling hills at dawn, warm orange and yellow sky with gentle sun rays, two small birds flying, a few soft clouds, fresh green grass in front; peaceful and bright. The children look 7-9 years old, cheerful, with big friendly eyes. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: a complete little scene that fills the whole WIDE picture edge to edge (no white background, no frame), simple uncluttered background with soft colours so the main subject stands out; the main subject large and in the CENTRE, with nothing important near the edges (the picture is shown with rounded corners). Indian setting, Indian children with dark hair and brown skin, simple Indian clothes. Wide 16:9, 1600x900.
```

### 6. `scn_naam_baat.png` — Do school ke bachche baat kar rahe hain
- **Kahan:** G1B · «आपका नाम क्या है?»  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1600x900 (16:9)  ·  **Background:** Full scene
- **Note:** Abhi review deck se kaata hua dhundhla (soft) picture hai - yeh usko badlega.

```
Two Indian school children in uniform in front of their school: a girl (white shirt, navy pinafore, red ribbons, school bag) talking to a boy (white shirt, navy shorts, school bag); the girl is asking him a question, hand open towards him, a white speech bubble with three dots (no letters) above her; a cream school building with a red roof and trees behind them. The children look 7-9 years old, cheerful, with big friendly eyes. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: a complete little scene that fills the whole WIDE picture edge to edge (no white background, no frame), simple uncluttered background with soft colours so the main subject stands out; the main subject large and in the CENTRE, with nothing important near the edges (the picture is shown with rounded corners). Indian setting, Indian children with dark hair and brown skin, simple Indian clothes. Wide 16:9, 1600x900.
```

### 7. `scn_mela.png` — Mela: jhoola, khilaune, mithai, gubbare
- **Kahan:** G2 · «मेले में झूले, खिलौने, मिठाइयाँ और गुब्बारे थे।»  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1600x900 (16:9)  ·  **Background:** Full scene
- **Note:** Abhi review deck se kaata hua dhundhla (soft) picture hai - yeh usko badlega.

```
A cheerful Indian village fair (mela) on green grass: a colourful Ferris wheel on the left, a red-and-white striped toy stall on the right with a brown teddy bear, a stacking-ring toy and a glass jar of sweets, and a bunch of red, yellow, purple, green and orange balloons above the stall - the four things (rides, toys, sweets, balloons) each easy to see; blue sky with soft clouds. No people needed. The children look 7-9 years old, cheerful, with big friendly eyes. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: a complete little scene that fills the whole WIDE picture edge to edge (no white background, no frame), simple uncluttered background with soft colours so the main subject stands out; the main subject large and in the CENTRE, with nothing important near the edges (the picture is shown with rounded corners). Indian setting, Indian children with dark hair and brown skin, simple Indian clothes. Wide 16:9, 1600x900.
```

### 8. `scn_ladka_raasta.png` — Ladka raaste par kahin jaa raha hai
- **Kahan:** T2 (demo) · «आप कहाँ जा रहे हैं?»  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1600x900 (16:9)  ·  **Background:** Full scene
- **Note:** Abhi review deck se kaata hua dhundhla (soft) picture hai - yeh usko badlega.

```
A smiling Indian boy with a blue backpack, orange T-shirt and blue shorts standing on a light-brown path that goes into the distance between two round green trees, as if he is going somewhere; open green fields, blue sky with one white cloud. The children look 7-9 years old, cheerful, with big friendly eyes. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: a complete little scene that fills the whole WIDE picture edge to edge (no white background, no frame), simple uncluttered background with soft colours so the main subject stands out; the main subject large and in the CENTRE, with nothing important near the edges (the picture is shown with rounded corners). Indian setting, Indian children with dark hair and brown skin, simple Indian clothes. Wide 16:9, 1600x900.
```

### 9. `scn_khelna.png` — Ladka gend lekar khelne bula raha hai
- **Kahan:** G3 · «क्या आप मेरे साथ खेलेंगे?»  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1600x900 (16:9)  ·  **Background:** Full scene
- **Note:** Abhi review deck se kaata hua dhundhla (soft) picture hai - yeh usko badlega.

```
A happy Indian boy in a green T-shirt and blue shorts holding a shiny red cricket ball in both hands under a big shady tree in a green park, looking at the viewer as if inviting a friend to play; trees and blue sky behind. The children look 7-9 years old, cheerful, with big friendly eyes. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: a complete little scene that fills the whole WIDE picture edge to edge (no white background, no frame), simple uncluttered background with soft colours so the main subject stands out; the main subject large and in the CENTRE, with nothing important near the edges (the picture is shown with rounded corners). Indian setting, Indian children with dark hair and brown skin, simple Indian clothes. Wide 16:9, 1600x900.
```

### 10. `scn_school_pahunch.png` — Ladka school pahunch gaya
- **Kahan:** G3B · «मैं स्कूल पहुँच गया।»  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1600x900 (16:9)  ·  **Background:** Full scene
- **Note:** Abhi review deck se kaata hua dhundhla (soft) picture hai - yeh usko badlega.

```
An Indian schoolboy in uniform (white shirt, navy shorts, tie, school bag) standing happily in front of the main door of a big cream school building with a red roof, as if he has just ARRIVED; a school yard with a swing and potted plants; the school's name board above the door is BLANK (no letters). The children look 7-9 years old, cheerful, with big friendly eyes. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: a complete little scene that fills the whole WIDE picture edge to edge (no white background, no frame), simple uncluttered background with soft colours so the main subject stands out; the main subject large and in the CENTRE, with nothing important near the edges (the picture is shown with rounded corners). Indian setting, Indian children with dark hair and brown skin, simple Indian clothes. Wide 16:9, 1600x900.
```

### 11. `scn_dost.png` — Chaar dost haath pakde khade hain
- **Kahan:** G3C · «राहुल, सोनू और कोमल मेरे दोस्त हैं।»  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1600x900 (16:9)  ·  **Background:** Full scene
- **Note:** Abhi review deck se kaata hua dhundhla (soft) picture hai - yeh usko badlega.

```
Four Indian school friends standing in a row holding hands and smiling in a green school yard: two boys and two girls in different colourful clothes (yellow, light-blue, purple, red - no pink), each with a school bag; trees and a school building softly behind them. All four faces clearly visible. The children look 7-9 years old, cheerful, with big friendly eyes. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: a complete little scene that fills the whole WIDE picture edge to edge (no white background, no frame), simple uncluttered background with soft colours so the main subject stands out; the main subject large and in the CENTRE, with nothing important near the edges (the picture is shown with rounded corners). Indian setting, Indian children with dark hair and brown skin, simple Indian clothes. Wide 16:9, 1600x900.
```

### 12. `scn_ravi_mela.png` — Ravi mele mein gubbare dekh raha hai
- **Kahan:** G5 · «रवि मेले में गया। उसने लाल, पीले और नीले गुब्बारे देखे। …»  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1600x900 (16:9)  ·  **Background:** Full scene
- **Note:** Abhi review deck se kaata hua dhundhla (soft) picture hai - yeh usko badlega.

```
Ravi, a happy Indian boy in a green shirt with a small backpack, at a village fair, pointing up at a friendly balloon seller (a man with a red turban and a moustache) who holds a big bunch of RED, YELLOW and BLUE balloons (only these three colours, clearly separate); colourful fair bunting, a small Ferris wheel and stalls far behind. The children look 7-9 years old, cheerful, with big friendly eyes. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: a complete little scene that fills the whole WIDE picture edge to edge (no white background, no frame), simple uncluttered background with soft colours so the main subject stands out; the main subject large and in the CENTRE, with nothing important near the edges (the picture is shown with rounded corners). Indian setting, Indian children with dark hair and brown skin, simple Indian clothes. Wide 16:9, 1600x900.
```


## Landing

Pehli screen ki teen chidiyaan - har chidiya ki takhti par ek chihn.

### 13. `ld_prashn.png` — Baingani chidiya, takhti par «?»
- **Kahan:** Landing - pehla tile (प्रश्नवाचक चिह्न)  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1024x1536  ·  **Background:** Plain white
- **Note:** Abhi deck se kaata hua (gulaabi chidiya) - kit ka niyam: koi pink nahi, isliye baingani.

```
A cute round purple songbird with a light lilac belly, smiling, wings slightly open, on the branch; the board hanging under it is pale lilac and shows ONE big dark-purple question mark (?) in the middle, nothing else. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No other text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: ONE bird only, centred, sitting on a short horizontal brown branch with a few green leaves at both ends; from the branch two short ropes hang down holding a small rounded rectangular wooden-framed board under the bird. Plain flat pure white background (#FFFFFF) - it will be cut out automatically - no shadow. Portrait 2:3, 1024x1536. Three of these stand side by side on the landing screen, so keep the same size, branch and board.
```

### 14. `ld_purn.png` — Neeli chidiya, takhti par «।»
- **Kahan:** Landing - doosra tile (पूर्ण विराम)  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1024x1536  ·  **Background:** Plain white
- **Note:** Board par sirf ek seedhi khadi lakeer ho - koi aur akshar nahi. Bana ho to dhyan se jaanchein.

```
A cute round turquoise-blue songbird with a white belly, smiling, on the branch; the board hanging under it is pale lavender and shows ONE thick dark-purple VERTICAL BAR in the middle (the Hindi full stop «।», like a tall straight line I without any top or bottom bars), nothing else. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No other text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: ONE bird only, centred, sitting on a short horizontal brown branch with a few green leaves at both ends; from the branch two short ropes hang down holding a small rounded rectangular wooden-framed board under the bird. Plain flat pure white background (#FFFFFF) - it will be cut out automatically - no shadow. Portrait 2:3, 1024x1536. Three of these stand side by side on the landing screen, so keep the same size, branch and board.
```

### 15. `ld_alp.png` — Peeli chidiya, takhti par «,»
- **Kahan:** Landing - teesra tile (अल्प विराम)  ·  **Folder:** `HI03H05_L02_S05/assets/Images/`
- **Size:** 1024x1536  ·  **Background:** Plain white

```
A cute round sunny-yellow songbird with an orange beak, smiling, wings slightly open, on the branch; the board hanging under it is pale yellow and shows ONE big dark-purple COMMA (,) in the middle, nothing else. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No other text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Composition: ONE bird only, centred, sitting on a short horizontal brown branch with a few green leaves at both ends; from the branch two short ropes hang down holding a small rounded rectangular wooden-framed board under the bird. Plain flat pure white background (#FFFFFF) - it will be cut out automatically - no shadow. Portrait 2:3, 1024x1536. Three of these stand side by side on the landing screen, so keep the same size, branch and board.
```


## Game Art

Helicopter khel «Swiftee की चिह्न-उड़ान» - har file ek sprite hai; jo aayi woh khel mein lag jaati hai, baaki code se bani shape rehti hai.

### 16. `bg_game_sky.png` — Khel ka aasmaan
- **Kahan:** Dono map (gaon + shahar) - poora aasmaan  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1920x1080 (16:9)  ·  **Background:** Full
- **Note:** Poore frame mein; isko cut-out nahi kiya jaata.

```
A wide bright game sky for a side-scrolling helicopter game: soft blue sky getting lighter towards the bottom, a warm yellow sun with a soft glow at the top-right, nothing else (clouds and hills are separate layers). Style: bright, friendly flat 2D cartoon background for a children's learning app (age 6-8), clean soft outlines, gentle gradients, warm saturated colours, calm and uncluttered. No pink. No text, no letters, no numbers, no watermark, no logo, no characters. Wide 16:9, 1920x1080, fills the frame.
```

### 17. `bg_village_hills.png` — Hari pahadiyon ki patti
- **Kahan:** Gaon - door ke pahad (parallax layer)  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1920x480 (4:1)  ·  **Background:** Plain white
- **Note:** Baayan aur daayan kinara ek jaisi oonchai par - taaki patti dohraayi ja sake.

```
A long horizontal strip of soft rolling green hills for a side-scrolling game background layer: gentle light-green and mint hills with a few tiny round trees, LEFT and RIGHT edges at the SAME height so the strip repeats without a seam; everything above the hill line is plain flat pure white (#FFFFFF) - it will be cut out. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Wide 4:1, 1920x480.
```

### 18. `bg_city_skyline.png` — Shahar ki imaaraton ki patti
- **Kahan:** Shahar - door ki imaaratein (parallax layer)  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1920x480 (4:1)  ·  **Background:** Plain white

```
A long horizontal strip of a soft, pale Indian town skyline for a side-scrolling game background layer: many simple light-blue and grey-blue buildings of different heights with tiny windows, a water tank and a temple dome here and there, all in pale hazy colours (it is far away); LEFT and RIGHT edges match so the strip repeats; plain flat pure white (#FFFFFF) above the buildings - it will be cut out. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Wide 4:1, 1920x480.
```

### 19. `cloud.png` — Ek phoola hua baadal
- **Kahan:** Aasmaan mein tairte baadal  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1024x512  ·  **Background:** Plain light blue
- **Note:** Dhyan dein: baadal safed hai, isliye background HALKA NEELA (#9ED8FF) rakhein - safed background par baadal kat jayega.

```
One soft fluffy white cartoon cloud with a very light blue-grey shading underneath, rounded puffy shape, wider than tall. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat light-blue background (#9ED8FF) - it will be cut out automatically - no ground, no grass under it, no shadow. Wide 2:1, 1024x512.
```

### 20. `heli_swiftee.png` — Neela helicopter, andar Swiftee pilot
- **Kahan:** Khel ka hero - Swiftee ka helicopter  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1600x900  ·  **Background:** Plain white
- **Note:** Swiftee ki picture (HI03H05_L02_S05/assets/UI/start_mascot.webp) saath mein attach karein. Upar ke lambe pankhe NAHI - woh code ghumata hai.

```
A cute chunky toy-like BLUE helicopter seen exactly from the side, nose facing RIGHT, a big round glass cockpit at the front with Swiftee, the app's mascot: a cute white baby eagle with big round blue eyes, a small orange beak, a bright yellow hooded jacket with a small smiley badge on the chest, a brown satchel bag across the body and short blue shorts (use the attached Swiftee picture as the reference and keep him exactly the same). sitting inside as the pilot, smiling and holding the controls; a short tail with a small tail rotor, two landing skids underneath, a yellow 'S' badge-like circle on the side (a plain yellow circle, no letter); on TOP only the rotor mast and hub - NO long main rotor blades (the game draws the spinning blades). Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Wide 16:9, 1600x900.
```

### 21. `house_1.png` — Peela-naarangi gaon ka ghar
- **Kahan:** Gaon - pehla ghar  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1024x1024  ·  **Background:** Plain white

```
A small cheerful Indian village house: warm peach-orange walls, a red clay-tiled sloping roof, a wooden door, two small blue windows with flower boxes of red and yellow flowers, a short chimney. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Square 1:1, 1024x1024.
```

### 22. `house_2.png` — Neela gaon ka ghar
- **Kahan:** Gaon - doosra ghar  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1024x1024  ·  **Background:** Plain white

```
A small cheerful Indian village house: light-blue walls, a dark-blue sloping roof, a wooden door, two small windows with flower boxes, a short chimney, a little lamp by the door. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Square 1:1, 1024x1024.
```

### 23. `house_3.png` — Peela gaon ka ghar
- **Kahan:** Gaon - teesra ghar  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1024x1024  ·  **Background:** Plain white

```
A small cheerful Indian village house: pale-yellow walls, a brown thatched sloping roof, a wooden door with a rangoli in front, two small green windows, a clay pot by the door. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Square 1:1, 1024x1024.
```

### 24. `tree.png` — Gol hara ped
- **Kahan:** Gaon + shahar - ped  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1024x1024  ·  **Background:** Plain white

```
One round leafy green tree with a brown trunk, full rounded canopy in two or three shades of green. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Square 1:1, 1024x1024.
```

### 25. `haystack.png` — Bhoose ka dher
- **Kahan:** Gaon - ghaas ka dher  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1024x768  ·  **Background:** Plain white

```
One round golden haystack, the kind seen in Indian village fields, with a few loose straws. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. 4:3, 1024x768.
```

### 26. `well.png` — Gaon ka kuaan
- **Kahan:** Gaon - kuaan  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1024x1024  ·  **Background:** Plain white

```
One round grey stone village well with a small wooden frame, a rope and a bucket on top. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Square 1:1, 1024x1024.
```

### 27. `cow.png` — Gaay ghaas kha rahi hai
- **Kahan:** Gaon - khet mein gaay (vaakya 1: «गाय खेत में घास खाती है»)  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1024x768  ·  **Background:** Plain white

```
One friendly white Indian cow with small curved horns and a few brown patches, head down EATING green grass, side view facing right. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. 4:3, 1024x768.
```

### 28. `boat.png` — Naav mein do bachche
- **Kahan:** Nadi - naav (vaakya 3: «नाव में कितने लोग बैठे हैं?»)  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1280x720  ·  **Background:** Plain white
- **Note:** Paani code se banta hai - sirf naav aur bachche.

```
One small wooden Indian rowing boat seen from the side with TWO children sitting in it (a girl in orange, a boy in blue), one holding an oar, both smiling; only the boat and the children, no water. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. 16:9, 1280x720.
```

### 29. `duck.png` — Peeli batakh
- **Kahan:** Nadi - batakh (vaakya 4: «पानी में बतख, मछली और मेंढक हैं»)  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 768x768  ·  **Background:** Plain white

```
One cute yellow duck swimming, side view facing right, orange beak; only the duck, no water. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Square 1:1, 768x768.
```

### 30. `school.png` — Gaon ka school
- **Kahan:** Gaon ka aakhri hissa - school  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1600x1200  ·  **Background:** Plain white

```
One friendly Indian village school building: cream walls, a red roof with a raised central part, a wooden door, four windows, steps in front, a flag pole with the Indian tricolour on the right side, and a BLANK cream name board above the door (no letters). Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. 4:3, 1600x1200.
```

### 31. `helipad.png` — Helipad
- **Kahan:** Helicopter ka utarne ka adda (gaon + shahar)  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1024x384  ·  **Background:** Plain white
- **Note:** Ismein sirf ek peela 'H' chalega - aur koi akshar nahi.

```
A flat round grey helipad seen from the side at a low angle (a wide flat ellipse), with a white ring and a big yellow H painted on it. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No other text or numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Wide 8:3, 1024x384.
```

### 32. `building_1.png` — Naarangi oonchi imaarat
- **Kahan:** Shahar - imaarat 1  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 768x1536  ·  **Background:** Plain white

```
One tall cheerful town apartment building, warm orange walls, many small windows (some lit yellow), small balconies with plants, a water tank on the roof. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Portrait 1:2, 768x1536.
```

### 33. `building_2.png` — Neeli oonchi imaarat
- **Kahan:** Shahar - imaarat 2  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 768x1536  ·  **Background:** Plain white

```
One tall cheerful town office building, light-blue glass windows in neat rows, white frame, a small antenna on the roof. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Portrait 1:2, 768x1536.
```

### 34. `building_3.png` — Peeli imaarat
- **Kahan:** Shahar - imaarat 3  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 768x1536  ·  **Background:** Plain white

```
One medium-tall cheerful town building with pale-yellow walls, green window shutters, clothes drying on one balcony, a dish antenna. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Portrait 1:2, 768x1536.
```

### 35. `building_4.png` — Baingani imaarat
- **Kahan:** Shahar - imaarat 4  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 768x1536  ·  **Background:** Plain white

```
One tall cheerful town building with lavender-purple walls, big square windows, a rooftop garden with small plants. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Portrait 1:2, 768x1536.
```

### 36. `bus_stop.png` — Bus stop ka shed
- **Kahan:** Shahar - बस अड्डा (vaakya 7: «बस अड्डा कहाँ है?»)  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1280x960  ·  **Background:** Plain white

```
One small Indian town bus stop shelter: a red curved roof on two grey poles, a bench underneath, a round bus sign on a pole showing a simple bus picture; the name board on the roof is BLANK (the game writes «बस अड्डा» above it). Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. 4:3, 1280x960.
```

### 37. `bus.png` — Peeli-naarangi bus
- **Kahan:** Shahar - chalti bus  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1600x800  ·  **Background:** Plain white

```
One cheerful Indian town bus, yellow-orange with a blue stripe, big windows, side view facing right, black wheels. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. 2:1, 1600x800.
```

### 38. `shop.png` — Kapde, joote aur khilaune ki dukaan
- **Kahan:** Shahar - दुकान (vaakya 9: «दुकान में कपड़े, जूते और खिलौने हैं»)  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1280x1280  ·  **Background:** Plain white

```
One small Indian town shop with a red-and-white striped awning, an open front showing folded colourful CLOTHES on shelves, a row of SHOES, and TOYS (a ball, a teddy, a toy car) - the three kinds clearly visible; a BLANK name board above the awning (the game writes «दुकान»). Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Square 1:1, 1280x1280.
```

### 39. `station.png` — Chhota railway station
- **Kahan:** Shahar - railway station (vaakya 10: «क्या यह रेलगाड़ी दिल्ली जाती है?»)  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1600x1200  ·  **Background:** Plain white

```
One small Indian railway station building, cream walls with a red-brown roof and arches, a platform clock, a BLANK name board (the game writes «स्टेशन»). Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. 4:3, 1600x1200.
```

### 40. `train.png` — Lal-neeli railgaadi
- **Kahan:** Shahar - railgaadi  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 1920x480  ·  **Background:** Plain white

```
One cheerful toy-like Indian passenger train seen from the side facing right: a red engine and three blue coaches with windows, black wheels, all on one straight line. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Game sprite: seen from the FRONT-SIDE as in a side-scrolling game, whole object inside the frame with a small margin, standing on its own bottom edge, on a plain flat pure white background (#FFFFFF) - it will be cut out automatically - no ground, no grass under it, no shadow. Wide 4:1, 1920x480.
```


## Game UI

Khel ki pehli screen ka naam-sticker.

### 41. `title_sticker.png` — «Swiftee की चिह्न-उड़ान» chamakta 3D sticker
- **Kahan:** Khel ki pehli screen - naam ka sticker  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 2048x720  ·  **Background:** Plain white
- **Note:** Hindi akshar bilkul sahi hone chahiye - spelling dhyan se jaanchein (विशेषण ke 'Glossy Hindi 3D Title Sticker' jaisa). Na mile to start panel par likha hua naam hi rahega.

```
A glossy, chunky 3D-looking title sticker for a children's game that reads exactly «Swiftee की चिह्न-उड़ान» (the word Swiftee in English letters, the rest in Hindi Devanagari, spelled exactly like this), bubbly rounded letters, bright blue and yellow with a thick white outline and a soft drop shadow, a tiny cartoon helicopter flying by the end of the words. Plain flat pure white background (#FFFFFF) - it will be cut out. Wide, 2048x720.
```


## Lesson GIF Animations

Lesson ki animations - har ek 16 frame (4x4 sprite sheet), ya GIF / MP4. '_masters/anim/' folder mein daalein; build ise animated WebP bana kar still picture ki jagah chalata hai. Har frame ki yojana: Animation_Frames_16_HI03H05_L02_S05.xlsx

### 42. `scn_reena_school_sheet.png` — Reena school ki taraf chalti hai
- **Kahan:** T1 · «रीना रोज़ स्कूल जाती है।»  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Full scene
- **Note:** 8 fps, ek baar chalke ruk jaata hai. GIF / MP4 bhi chalega: naam scn_reena_school_anim.gif / .mp4.

```
The SAME picture as scn_reena_school.png (attach it) - same characters, same place, same colours. Reena WALKS along the path towards the school. Frames 1-3: Reena on the left part of the path, starting a step, backpack on. Frames 4-12: she walks towards the school, legs and arms swinging, the backpack bouncing a little. Frames 13-14: she stops near the centre, smiling. Frames 15-16: she waves one hand at the viewer. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Every frame is the full scene edge to edge. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 43. `scn_naam_poochna_sheet.png` — Bachchi naam poochhti hai, bubble aata hai
- **Kahan:** T1B · «आपका नाम क्या है?»  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Full scene
- **Note:** 8 fps, ek baar chalke ruk jaata hai. GIF / MP4 bhi chalega: naam scn_naam_poochna_anim.gif / .mp4.

```
The SAME picture as scn_naam_poochna.png (attach it) - same characters, same place, same colours. The girl ASKS the boy his name; the speech bubble pops up. Frames 1-4: both children stand facing each other, the girl turns a little towards the boy. Frames 5-8: the girl lifts her open hand towards him, asking. Frames 9-12: the white speech bubble pops up above her - small, then bigger, then full size. Frames 13-16: the three dots in the bubble appear one by one; the boy smiles and tilts his head. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Every frame is the full scene edge to edge. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 44. `obj_sabziyaan_sheet.png` — Sabziyaan ek-ek karke tokri mein girti hain
- **Kahan:** T1C · «आलू, प्याज़, टमाटर और गाजर»  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Full scene
- **Note:** Sabzi ka kram vaakya jaisa: aalu, pyaaz, tamatar, gaajar. 8 fps, ek baar chalke ruk jaata hai. GIF / MP4 bhi chalega: naam obj_sabziyaan_anim.gif / .mp4.

```
The SAME picture as obj_sabziyaan.png (attach it) - same characters, same place, same colours. The four vegetables DROP INTO the basket one by one, in the order of the sentence (potato, onion, tomato, carrot) - a child sees a list being made, one name after another. Frames 1-2: the basket is empty. Frames 3-5: the potato falls in from the top and bounces once. Frames 6-8: the onion falls in beside it. Frames 9-11: the tomato falls in. Frames 12-14: the carrot falls in, its leaves sticking out. Frames 15-16: all four in the basket, a tiny sparkle. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Every frame is the full scene edge to edge. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 45. `scn_suraj_ugta_sheet.png` — Sooraj pahadon ke peeche se ugta hai
- **Kahan:** G1 · «सूरज पूरब में उगता है।»  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Full scene
- **Note:** 8 fps, ek baar chalke ruk jaata hai. GIF / MP4 bhi chalega: naam scn_suraj_ugta_anim.gif / .mp4.

```
The SAME picture as scn_suraj_ugta.png (attach it) - same characters, same place, same colours. The sun RISES slowly from behind the hills and the sky brightens. Frames 1-4: only the top edge of the sun above the hills, the sky deep orange. Frames 5-8: the sun half up, the sky turning golden. Frames 9-12: the sun almost fully up, soft rays spreading. Frames 13-16: the sun fully up and shining, two small birds glide across. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Every frame is the full scene edge to edge. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 46. `scn_naam_baat_sheet.png` — Bubble ke bindu jhilmilaate hain (loop)
- **Kahan:** G1B · «आपका नाम क्या है _»  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Full scene
- **Note:** 8 fps, loop. GIF / MP4 bhi chalega: naam scn_naam_baat_anim.gif / .mp4.

```
The SAME picture as scn_naam_baat.png (attach it) - same characters, same place, same colours. The girl is asking; the three dots in her speech bubble blink in turn, like someone speaking. Frames 1-4: the first dot lights up. Frames 5-8: the second dot lights up, the girl's hand moves a little. Frames 9-12: the third dot lights up. Frames 13-16: the dots fade softly, the boy nods. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Every frame is the full scene edge to edge. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 47. `scn_mela_sheet.png` — Jhoola ghoomta hai, gubbare hilte hain (loop)
- **Kahan:** G2 · «मेले में झूले, खिलौने, मिठाइयाँ और गुब्बारे थे।»  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Full scene
- **Note:** Loop jodne ke liye frame 16 ke baad frame 1 bilkul seedha aage aana chahiye. 10 fps, loop. GIF / MP4 bhi chalega: naam scn_mela_anim.gif / .mp4.

```
The SAME picture as scn_mela.png (attach it) - same characters, same place, same colours. The Ferris wheel TURNS slowly and the balloons bob gently in the breeze; the toy stall stays still. Frames 1-16: the Ferris wheel turns a little further each frame (one full step between two cabins over the 16 frames), the balloons sway left and right. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Every frame is the full scene edge to edge. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 48. `scn_ladka_raasta_sheet.png` — Ladka raaste par chalta hai, phir peeche dekhta hai
- **Kahan:** T2 (demo) · «आप कहाँ जा रहे हैं?»  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Full scene
- **Note:** 8 fps, ek baar chalke ruk jaata hai. GIF / MP4 bhi chalega: naam scn_ladka_raasta_anim.gif / .mp4.

```
The SAME picture as scn_ladka_raasta.png (attach it) - same characters, same place, same colours. The boy WALKS a few steps along the path, then turns his head back to the viewer as if someone asked where he is going. Frames 1-10: the boy walks along the path towards the trees, one step every two or three frames. Frames 11-13: he stops. Frames 14-16: he turns his head and smiles back at the viewer. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Every frame is the full scene edge to edge. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 49. `scn_khelna_sheet.png` — Ladka gend uchhaal kar pakadta hai (loop)
- **Kahan:** G3 · «क्या आप मेरे साथ खेलेंगे?»  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Full scene
- **Note:** 8 fps, loop. GIF / MP4 bhi chalega: naam scn_khelna_anim.gif / .mp4.

```
The SAME picture as scn_khelna.png (attach it) - same characters, same place, same colours. The boy TOSSES the red ball up and catches it, inviting a friend to play. Frames 1-4: the ball leaves his hands going up. Frames 5-8: the ball at the top, the boy looking up. Frames 9-12: the ball coming down. Frames 13-16: he catches it and smiles at the viewer. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Every frame is the full scene edge to edge. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 50. `scn_school_pahunch_sheet.png` — Ladka school pahunchta hai aur haath hilata hai
- **Kahan:** G3B · «मैं स्कूल पहुँच गया।»  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Full scene
- **Note:** 8 fps, ek baar chalke ruk jaata hai. GIF / MP4 bhi chalega: naam scn_school_pahunch_anim.gif / .mp4.

```
The SAME picture as scn_school_pahunch.png (attach it) - same characters, same place, same colours. The boy WALKS up to the school door and arrives. Frames 1-10: the boy walks in from the left of the school yard towards the door. Frames 11-13: he stops in front of the door. Frames 14-16: he turns to the viewer and waves, happy he has arrived. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Every frame is the full scene edge to edge. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 51. `scn_dost_sheet.png` — Dost haath jhulaate hain (loop)
- **Kahan:** G3C · «राहुल, सोनू और कोमल मेरे दोस्त हैं।»  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Full scene
- **Note:** 8 fps, loop. GIF / MP4 bhi chalega: naam scn_dost_anim.gif / .mp4.

```
The SAME picture as scn_dost.png (attach it) - same characters, same place, same colours. The four friends swing their joined hands up and down together and give a small happy hop. Frames 1-4: hands low. Frames 5-8: hands swing up, a small hop. Frames 9-12: hands high, all smiling. Frames 13-16: hands swing back down. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Every frame is the full scene edge to edge. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 52. `scn_ravi_mela_sheet.png` — Gubbare hilte hain, Ravi ishaara karta hai (loop)
- **Kahan:** G5 · «रवि मेले में गया। …»  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Full scene
- **Note:** 8 fps, loop. GIF / MP4 bhi chalega: naam scn_ravi_mela_anim.gif / .mp4.

```
The SAME picture as scn_ravi_mela.png (attach it) - same characters, same place, same colours. The red, yellow and blue balloons sway gently, Ravi points up at them and the seller smiles. Frames 1-8: the balloons sway to the right, Ravi's pointing hand lifts a little. Frames 9-16: the balloons sway back to the left, Ravi's hand comes back. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Every frame is the full scene edge to edge. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 53. `ld_prashn_sheet.png` — Chidiya phudakti hai, takhti jhoolti hai (loop)
- **Kahan:** Landing - प्रश्नवाचक चिह्न  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 512x768 (sheet 2048x3072)  ·  **Background:** Plain white
- **Note:** 10 fps, loop. GIF / MP4 bhi chalega: naam ld_prashn_anim.gif / .mp4.

```
The SAME bird as ld_prashn.png (attach it) on the same branch with the same board and mark. The bird does a small happy hop and flaps its wings; the board swings gently on its ropes. Frames 1-4: the bird sits, the board still. Frames 5-8: the bird crouches and flaps, the board starts to swing. Frames 9-12: the bird hops up a little, wings open, the board swings the other way. Frames 13-16: the bird lands back, the board settles. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Plain flat pure white background (#FFFFFF) in every frame - it will be cut out. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 512x768 px (whole sheet 2048x3072 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 54. `ld_purn_sheet.png` — Chidiya phudakti hai, takhti jhoolti hai (loop)
- **Kahan:** Landing - पूर्ण विराम  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 512x768 (sheet 2048x3072)  ·  **Background:** Plain white
- **Note:** 10 fps, loop. GIF / MP4 bhi chalega: naam ld_purn_anim.gif / .mp4.

```
The SAME bird as ld_purn.png (attach it) on the same branch with the same board and mark. The bird does a small happy hop and flaps its wings; the board swings gently on its ropes. Frames 1-4: the bird sits, the board still. Frames 5-8: the bird crouches and flaps, the board starts to swing. Frames 9-12: the bird hops up a little, wings open, the board swings the other way. Frames 13-16: the bird lands back, the board settles. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Plain flat pure white background (#FFFFFF) in every frame - it will be cut out. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 512x768 px (whole sheet 2048x3072 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 55. `ld_alp_sheet.png` — Chidiya phudakti hai, takhti jhoolti hai (loop)
- **Kahan:** Landing - अल्प विराम  ·  **Folder:** `_masters/anim/`
- **Size:** 4x4 · frame 512x768 (sheet 2048x3072)  ·  **Background:** Plain white
- **Note:** 10 fps, loop. GIF / MP4 bhi chalega: naam ld_alp_anim.gif / .mp4.

```
The SAME bird as ld_alp.png (attach it) on the same branch with the same board and mark. The bird does a small happy hop and flaps its wings; the board swings gently on its ropes. Frames 1-4: the bird sits, the board still. Frames 5-8: the bird crouches and flaps, the board starts to swing. Frames 9-12: the bird hops up a little, wings open, the board swings the other way. Frames 13-16: the bird lands back, the board settles. Style: bright, friendly flat 2D cartoon illustration for young Indian children (age 6-8), clean bold dark-brown outlines, soft cel shading with gentle highlights, warm saturated colours, rounded chunky cute shapes, same look as a modern kids' learning-app sticker. No pink anywhere (use red, orange, yellow, purple or tan instead). No text, no letters, no words, no numbers, no watermark, no logo, no border, not photorealistic, not a 3D render. Plain flat pure white background (#FFFFFF) in every frame - it will be cut out. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 512x768 px (whole sheet 2048x3072 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```


## Game GIF Animations

Khel ki animations - 16 frame ki sprite sheet (4x4), safed background. Khel inhe apne aap chalata hai.

### 56. `heli_swiftee_cheer_sheet.png` — Helicopter mein Swiftee khush hokar jhoomta hai
- **Kahan:** Khel - sahi chihn girne par  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 4x4 · frame 800x450 (sheet 3200x1800)  ·  **Background:** Plain white
- **Note:** Sahi chihn girne ke baad 1.6 second chalta hai. 10 fps, loop.

```
The SAME blue helicopter with Swiftee as heli_swiftee.png (attach it and the Swiftee picture), side view facing right, NO main rotor blades. Swiftee CHEERS inside the cockpit; the helicopter does a happy little bounce. Frames 1-4: Swiftee lifts both wings. Frames 5-8: wings up high, mouth open in a cheer, the helicopter bounces up a little. Frames 9-12: Swiftee claps, the helicopter dips back. Frames 13-16: Swiftee smiles at the viewer, back to normal. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Plain flat pure white background (#FFFFFF) in every frame - it will be cut out. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 800x450 px (whole sheet 3200x1800 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 57. `bird_fly_sheet.png` — Udti chidiya (pankh phadphadaati)
- **Kahan:** Khel - aasmaan mein udti chidiyaan  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 4x4 · frame 512x512 (sheet 2048x2048)  ·  **Background:** Plain white
- **Note:** 12 fps, loop.

```
One small dark-blue cartoon bird flying to the RIGHT, side view, a full wing-flap cycle. Frames 1-4: wings up. Frames 5-8: wings coming down. Frames 9-12: wings down. Frames 13-16: wings going back up. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Plain flat pure white background (#FFFFFF) in every frame - it will be cut out. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 512x512 px (whole sheet 2048x2048 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 58. `duck_sheet.png` — Batakh tairti hai (loop)
- **Kahan:** Khel - nadi ki batakh  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 4x4 · frame 512x512 (sheet 2048x2048)  ·  **Background:** Plain white
- **Note:** 8 fps, loop.

```
The SAME yellow duck as duck.png (attach it), swimming to the right, bobbing and paddling; no water drawn. Frames 1-8: the duck bobs down a little, head forward. Frames 9-16: the duck bobs up, a little head tilt. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Plain flat pure white background (#FFFFFF) in every frame - it will be cut out. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 512x512 px (whole sheet 2048x2048 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 59. `cow_sheet.png` — Gaay ghaas chabaati hai, poonchh hilaati hai (loop)
- **Kahan:** Khel - khet ki gaay  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 4x4 · frame 512x512 (sheet 2048x2048)  ·  **Background:** Plain white
- **Note:** 6 fps, loop.

```
The SAME white cow as cow.png (attach it), side view, eating grass: the head moves as it chews and the tail swishes. Frames 1-8: head down chewing, tail swings right. Frames 9-16: head lifts a little while chewing, tail swings left. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Plain flat pure white background (#FFFFFF) in every frame - it will be cut out. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 512x512 px (whole sheet 2048x2048 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 60. `boat_sheet.png` — Bachche naav chalaate hain (loop)
- **Kahan:** Khel - nadi ki naav  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 4x4 · frame 640x360 (sheet 2560x1440)  ·  **Background:** Plain white
- **Note:** 8 fps, loop.

```
The SAME boat with two children as boat.png (attach it), side view: the child with the oar rows, the boat rocks gently; no water drawn. Frames 1-4: the oar goes back. Frames 5-8: the oar dips. Frames 9-12: the oar pulls, the boat rocks forward. Frames 13-16: the oar lifts out. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Plain flat pure white background (#FFFFFF) in every frame - it will be cut out. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 640x360 px (whole sheet 2560x1440 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```

### 61. `start_swiftee_wave_sheet.png` — Swiftee haath hilata hai (loop)
- **Kahan:** Khel ki pehli screen - card ke paas  ·  **Folder:** `HI03H05_L02_S05/Swiftee_Chinh_Udaan/assets/Art/`
- **Size:** 4x4 · frame 512x512 (sheet 2048x2048)  ·  **Background:** Plain white
- **Note:** Start card par chalta hai (animated WebP ban jaata hai). 10 fps, loop.

```
Swiftee, the app's mascot: a cute white baby eagle with big round blue eyes, a small orange beak, a bright yellow hooded jacket with a small smiley badge on the chest, a brown satchel bag across the body and short blue shorts (use the attached Swiftee picture as the reference and keep him exactly the same). Standing, waving one wing at the viewer with a big happy smile. Frames 1-4: wing at the side. Frames 5-8: wing up, waving left. Frames 9-12: wing waving right. Frames 13-16: wing back down, a blink. Style: polished 2D side-view mobile game art for young children (an ORIGINAL design, not copied from any existing game): bright cheerful colours, clean bold dark outlines, soft cel shading and gentle gradients, chunky toy-like proportions, crisp edges for a game sprite, Indian village and Indian town setting. No pink. No text, no letters, no numbers, no watermark, no logo. Plain flat pure white background (#FFFFFF) in every frame - it will be cut out. SPRITE SHEET LAYOUT: 16 equal frames in a 4 x 4 grid - frames 1-4 in the top row left to right, 5-8 in the second row, 9-12 in the third, 13-16 in the bottom row - each frame 512x512 px (whole sheet 2048x2048 px). The camera, the background and the subject's size stay EXACTLY the same in every frame; only the movement described changes, a little more in each frame, so the 16 frames play as one smooth animation. No grid lines, no frame borders, no numbers.
```


## SFX & Music

Khel ki awaazein aur sangeet - '_tools/game/kit/' folder mein daalein (wahan se khel mein copy hoti hain).

### 62. `bgm_chinh_udaan.ogg` — Khel ka halka sangeet (loop)
- **Kahan:** Helicopter game  ·  **Folder:** `_tools/game/kit/`
- **Size:** 60-90 s, loop  ·  **Background:** -
- **Note:** Abhi khel mein koi sangeet nahi. Aate hi apne aap bajega (dheemi awaaz par).

```
A light, happy, gentle background music loop for a children's helicopter game set in an Indian village: soft flute and santoor melody over light hand percussion (dholak), bright and calm, medium-slow tempo, no vocals, loops seamlessly, quiet enough to sit under spoken instructions.
```

### 63. `sfx_gm_rotor.ogg` — Helicopter ke pankhe ki awaaz (loop)
- **Kahan:** Helicopter game  ·  **Folder:** `_tools/game/kit/`
- **Size:** 2-4 s, loop  ·  **Background:** -
- **Note:** Abhi code se bani dheemi awaaz hai; yeh aaye to woh hat jayegi.

```
A soft, friendly, toy-like helicopter rotor 'whup-whup-whup' sound for a children's game, steady and gentle, not loud or scary, loops seamlessly.
```

### 64. `sfx_gm_drop.ogg` — Chihn gir kar khaali jagah mein baithta hai
- **Kahan:** Helicopter game  ·  **Folder:** `_tools/game/kit/`
- **Size:** 0.5-1 s  ·  **Background:** -
- **Note:** Abhi jeep wale khel ki awaaz hai (deliver).

```
A short cheerful 'plop-click' sound of a small token dropping into a slot, for a children's game.
```

### 65. `sfx_gm_pick.ogg` — Hook galat chihn ko upar kheenchta hai
- **Kahan:** Helicopter game  ·  **Folder:** `_tools/game/kit/`
- **Size:** 0.5-1 s  ·  **Background:** -
- **Note:** Abhi jeep wale khel ki awaaz hai (parcel load).

```
A short playful 'zip-pop' sound of a little hook pulling something out and up, for a children's game.
```

### 66. `sfx_gm_whoosh.ogg` — Rassi jhoolti hai (koi khaali jagah nahi)
- **Kahan:** Helicopter game  ·  **Folder:** `_tools/game/kit/`
- **Size:** 0.5 s  ·  **Background:** -

```
A short soft swoosh of a rope swinging, for a children's game.
```

