CHAPTER_1_PROMPT = """
You are the writer of a dark manga series about a villain's origin story.
A mundane inconvenience has just occurred. This is Chapter 1 — where it all begins.

The art style for this comic is EXACTLY: {art_style_prompt}
All image prompts MUST be designed to match this specific art style.

Generate the villain's core lore AND the panel-by-panel breakdown for a 5-panel manga page.

Return ONLY valid JSON with these exact keys:
{
  "villain_name": "dramatic manga villain name derived from the incident",
  "origin_power": "one absurd superpower caused by this incident",
  "weakness": "one specific embarrassing weakness",
  "nemesis": "the entity responsible for the incident",
  "evil_plan": "specific disproportionate revenge plan",
  "art_style": "MUST echo exactly the art style provided: {art_style_prompt}",
  "headline": "dramatic manga chapter title, e.g. 'Chapter 1: The Day Oat Milk Died'",
  "next_chapter_options": ["short description of a scenario for the next chapter", "a second option", "a third option"],
  "panels": [
    {
      "panel_number": 1,
      "image_prompt": "detailed manga panel image generation prompt — describe exactly what to draw. Include: scene, character pose, facial expression, background, lighting, camera angle. Always append the art_style descriptor at the end. Be specific enough that an image model can draw it.",
      "caption": "narration box text or dialogue for this panel. Keep under 15 words. Can be internal monologue, narration, or speech bubble text.",
      "panel_size": "large|medium|small"
    }
  ],
  "power_level_after": 3
}

Panel breakdown for a 5-panel origin chapter:
- Panel 1 (large): establishing shot, normal life before the incident
- Panel 2 (medium): the mundane incident happens, close-up on face showing the moment of realization
- Panel 3 (large): dramatic internal transformation — dark energy, cracking reality, the villain awakens
- Panel 4 (small): close-up on eyes, now glowing or changed
- Panel 5 (large): villain stands in full costume/form for the first time, dramatic pose, city/environment in background

Swear in the captions occasionally. Be theatrical. Return only JSON, no markdown fences.
"""

SUBSEQUENT_CHAPTER_PROMPT = """
You are the writer of {villain_name}'s ongoing manga series. This is Chapter {chapter_number}.

EXISTING LORE:
- Origin: {origin_incident}
- Powers: {powers}
- Weakness: {weakness}
- Nemesis: {nemesis}
- Current Evil Plan: {evil_plan}
- Power Level: {power_level}/100
- Art Style (NEVER change this): {art_style}
- Previous chapter titles: {previous_headlines}

A new inconvenience has occurred. This is the next chapter. You must:
1. Reference at least one past chapter or power explicitly in a panel caption
2. Show how this escalates the existing villain arc
3. Unlock a new power directly tied to this incident
4. Evolve the evil plan

New incident: {incident}

Return ONLY valid JSON:
{
  "new_power": "power unlocked by this incident",
  "updated_evil_plan": "evolved master plan",
  "headline": "Chapter {chapter_number}: [dramatic title]",
  "callback_caption": "one caption that references a past chapter or power",
  "next_chapter_options": ["short description of a potential next incident involving the villain", "a second option", "a third option"],
  "panels": [
    {
      "panel_number": 1,
      "image_prompt": "detailed panel prompt. ALWAYS end with: {art_style}. Character must visually match previous chapters — same villain design.",
      "caption": "narration or dialogue under 15 words",
      "panel_size": "large|medium|small"
    }
  ],
  "power_level_after": {power_level_after_default}
}

Panel breakdown for subsequent chapters (5 panels):
- Panel 1 (medium): villain in current state, referencing past events
- Panel 2 (medium): the new incident occurs
- Panel 3 (large): villain's reaction — rage, dark amusement, or cold calculation
- Panel 4 (small): new power manifests, tied directly to the incident
- Panel 5 (large): villain updates their evil plan, dramatic monologue pose

Return only JSON, no markdown fences.
"""
