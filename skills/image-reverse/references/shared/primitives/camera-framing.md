# Camera & Framing Primitives

Define shot scale, camera angle, lens perspective, and aspect ratio explicitly at the start of every prompt. Image generators anchor spatial hierarchy on the opening framing tokens; omitting them pushes the composition toward a flat, generic eye-level medium shot.

## Shot Scales

- **Extreme Close-Up (ECU):** Tight crop from forehead to chin or eyes across the frame width; isolates fierce gaze, micro-expression, skin pores, ink line weight, and passing foreground streaks.
- **Close-Up (CU):** Head and upper shoulders filling most of the frame height; keeps facial expression dominant while revealing collar armor, fabric folds, or weapon hilt hints.
- **Medium Shot (MS):** Waist-up or chest-up framing; balances expressive character posture with hands, held props, and immediate environmental context.
- **Wide Shot (WS):** Full figure anchored in a legible setting; communicates stance, movement trajectory, and spatial tension between subject and ground plane.
- **Sweeping Vista / Extreme Wide Shot (EWS):** Small hero silhouette staged against massive terrain, weather formations, or armies; conveys scale, isolation, and mythic momentum.

## Camera Angles

- **Low-Angle Heroic:** Camera positioned below chest or horizon line looking upward; enlarges silhouette mass, elevates authority, and pulls dramatic sky behind the subject.
- **Eye-Level Confrontational:** Lens locked straight with the subject's gaze line; creates direct psychological intensity and intimate viewer lock.
- **High-Angle Tactical:** Camera looking downward across a table, canyon, or battlefield plane; clarifies spatial layout, ranks, routes, and cause-and-effect geometry.

## Lens Perspective

- **Wide-Angle Foreshortening (18mm–28mm feel):** Exaggerates distance between foreground limbs/props and midground torso, turning outstretched hands, blades, or flowing silk into dynamic depth spears.
- **Standard Cinematic (35mm–50mm feel):** Natural facial proportions with grounded parallax; ideal when likeness accuracy and calm staging matter most.
- **Telephoto Compression (85mm–135mm feel):** Stacks distant mountains, armies, banners, and cloud layers tightly behind the subject while softening foreground and background planes.

## Aspect Ratio Defaults

- **21:9 (Cinematic Ultrawide):** Best for sweeping vistas, horizontal cavalry charges, dramatic duels, and tight eye-line close-ups with sweeping motion across the frame.
- **16:9 (Widescreen Keyframe):** Balanced default for narrative scenes, hero portraits with environment, and general storytelling frames.
- **4:5 or 2:3 (Vertical Portrait):** Use only when the request specifically asks for vertical crops, mobile wallpapers, or tall standing figures.
