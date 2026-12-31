# Universal Anti-Slop Veto Checklist

Run this gate before returning a compiled prompt and again when auditing any generated image. Every item targets a concrete failure mode of modern AI image models.

## Banned Buzzwords (Never Emit)

Do not pad prompts with empty quality slogans. Modern natural-language models treat them as weak style clichés that pull renders toward glossy, over-processed stock art instead of grounded craftsmanship.

- `masterpiece`, `best quality`, `top quality`
- `8k`, `4k`, `16k`, `ultra HD`, `super resolution`
- `ultra detailed`, `insanely detailed`, `hyperdetailed`, `intricate details` (name the actual physical details instead: forged lamellar rivets, frayed silk threads, dry-brush rock strata)
- `trending on artstation`, `award winning`, `viral`
- `hyperrealistic`, `photorealistic` (unless the task explicitly asks for real-world photography)
- `unreal engine`, `octane render`, `ray tracing` (unless explicitly requesting 3D CGI output)

## Pre-Output Prompt Checks

1. **Framing Complete:** Shot scale, camera angle, depth planes, and explicit aspect ratio are all stated.
2. **Concrete Medium Cue:** Physical surface behavior (brushwork, ink taper, paper grain, lens bokeh, or pigment texture) replaces vague quality adjectives.
3. **Single Coherent Light Logic:** Dominant light direction, warmth/coolness, and shadow contrast do not contradict one another.
4. **No Accidental Text or UI:** Unless the task explicitly asks for readable typography, state cleanly that the image contains zero text, zero titles, zero watermarks, zero signatures, and zero UI overlays.
5. **Full-Bleed Frame:** No unintended black cinema letterbox bars, white borders, split-screen panels, or collage frames.

## Post-Generation Visual Audit

- **Anatomy & Props:** Verify finger counts, joint bend direction, grip alignment on weapons/tools, eye tracking direction, and symmetric armor/garment construction.
- **Texture Honesty:** Check that painted or illustrated styles keep genuine brush/ink variation across faces, hair, and cloth rather than collapsing into smooth airbrushed plastic.
- **Edge Cleanliness:** Confirm no stray gibberish characters, corner stamps, watermarks, or cropped-off frame bars appeared along the canvas perimeter.
- **Focal Separation:** Squint test — the primary subject and focal action must read immediately from value contrast alone.
