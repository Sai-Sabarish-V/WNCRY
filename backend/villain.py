import os
import json
from google import genai
from prompts import CHAPTER_1_PROMPT, SUBSEQUENT_CHAPTER_PROMPT
from db import get_villain_profile, get_chapters, save_villain_profile, update_villain_profile

# genai.Client automatically picks up the GEMINI_API_KEY environment variable.
client = genai.Client()

def clean_json(text):
    text = text.strip()
    if text.startswith('```json'):
        text = text[7:]
    elif text.startswith('```'):
        text = text[3:]
    if text.endswith('```'):
        text = text[:-3]
    return text.strip()

def generate_chapter(session_id, incident, style=None):
    profile = get_villain_profile(session_id)
    chapters = get_chapters(session_id)
    
    is_first_chapter = not profile

    if is_first_chapter:
        art_style_str = style if style else "dark seinen ink style with heavy shadows"
        prompt = CHAPTER_1_PROMPT.replace("{art_style_prompt}", art_style_str) + f"\n\nIncident: {incident}\n"
    else:
        previous_headlines = ", ".join([c['headline'] for c in chapters])
        powers_str = ", ".join(profile['powers']) if profile['powers'] else "None yet"
        power_level_after_default = str(profile.get('power_level', 1) + 5)
        
        prompt = (SUBSEQUENT_CHAPTER_PROMPT
            .replace("{villain_name}", str(profile['villain_name']))
            .replace("{chapter_number}", str(len(chapters) + 1))
            .replace("{origin_incident}", str(profile['origin_incident']))
            .replace("{powers}", str(powers_str))
            .replace("{weakness}", str(profile.get('weakness', '')))
            .replace("{nemesis}", str(profile.get('nemesis', '')))
            .replace("{evil_plan}", str(profile.get('evil_plan', '')))
            .replace("{power_level}", str(profile.get('power_level', 1)))
            .replace("{art_style}", str(profile['art_style']))
            .replace("{previous_headlines}", str(previous_headlines))
            .replace("{incident}", str(incident))
            .replace("{power_level_after_default}", str(power_level_after_default))
        )

    response = client.models.generate_content(
        model='gemini-2.5-flash',
        contents=prompt
    )
    resp_text = clean_json(response.text)
    
    try:
        data = json.loads(resp_text)
    except json.JSONDecodeError as e:
        print("Failed to parse JSON:", resp_text)
        raise e

    if is_first_chapter:
        profile_data = {
            'session_id': session_id,
            'villain_name': data['villain_name'],
            'origin_incident': incident,
            'powers': [data['origin_power']] if 'origin_power' in data else [],
            'weakness': data.get('weakness', ''),
            'nemesis': data.get('nemesis', ''),
            'power_level': int(data.get('power_level_after', 3)),
            'evil_plan': data.get('evil_plan', ''),
            'art_style': style if style else data.get('art_style', 'dark seinen ink style')
        }
        save_villain_profile(profile_data)
        profile = profile_data
    else:
        new_power = data.get('new_power', '')
        updated_evil_plan = data.get('updated_evil_plan', profile['evil_plan'])
        power_level_after = int(data.get('power_level_after', profile['power_level'] + 5))
        update_villain_profile(session_id, new_power, updated_evil_plan, power_level_after)
        profile = get_villain_profile(session_id)

    chapter_data = {
        'session_id': session_id,
        'chapter_number': 1 if is_first_chapter else len(chapters) + 1,
        'incident': incident,
        'headline': data.get('headline', f'Chapter {1 if is_first_chapter else len(chapters) + 1}'),
        'new_power': data.get('origin_power') if is_first_chapter else data.get('new_power', ''),
        'power_level_after': int(data.get('power_level_after', 3)),
        'panel_prompts': data.get('panels', []),
        'panel_images': [],
        'panel_captions': [p.get('caption', '') for p in data.get('panels', [])],
        'next_options': data.get('next_chapter_options', [])
    }
    
    return chapter_data, profile
