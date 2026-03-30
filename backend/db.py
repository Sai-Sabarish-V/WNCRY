import sqlite3
import json

DB_NAME = "manga.db"

def get_db():
    conn = sqlite3.connect(DB_NAME)
    conn.row_factory = sqlite3.Row
    return conn

def init_db():
    conn = get_db()
    cursor = conn.cursor()
    
    cursor.execute('''
        CREATE TABLE IF NOT EXISTS villain_profile (
            session_id TEXT UNIQUE PRIMARY KEY,
            villain_name TEXT,
            origin_incident TEXT,
            powers TEXT,
            weakness TEXT,
            nemesis TEXT,
            power_level INTEGER DEFAULT 1,
            evil_plan TEXT,
            art_style TEXT
        )
    ''')

    cursor.execute('''
        CREATE TABLE IF NOT EXISTS chapters (
            id INTEGER PRIMARY KEY AUTOINCREMENT,
            session_id TEXT,
            chapter_number INTEGER,
            incident TEXT,
            headline TEXT,
            new_power TEXT,
            power_level_after INTEGER,
            panel_prompts TEXT,
            panel_images TEXT,
            panel_captions TEXT,
            next_options TEXT,
            created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
            FOREIGN KEY(session_id) REFERENCES villain_profile(session_id)
        )
    ''')

    try:
        cursor.execute("ALTER TABLE chapters ADD COLUMN next_options TEXT")
    except sqlite3.OperationalError:
        pass # Column already exists
    
    conn.commit()
    conn.close()

def save_villain_profile(profile_data):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('''
        INSERT OR REPLACE INTO villain_profile (
            session_id, villain_name, origin_incident, powers,
            weakness, nemesis, power_level, evil_plan, art_style
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        profile_data['session_id'],
        profile_data['villain_name'],
        profile_data.get('origin_incident', ''),
        json.dumps(profile_data.get('powers', [])),
        profile_data['weakness'],
        profile_data['nemesis'],
        profile_data.get('power_level', 1),
        profile_data['evil_plan'],
        profile_data['art_style']
    ))
    conn.commit()
    conn.close()

def update_villain_profile(session_id, new_power, updated_evil_plan, power_level_after):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT powers FROM villain_profile WHERE session_id = ?", (session_id,))
    row = cursor.fetchone()
    powers = json.loads(row['powers']) if row and row['powers'] else []
    if new_power:
        powers.append(new_power)
    
    cursor.execute('''
        UPDATE villain_profile 
        SET powers = ?, evil_plan = ?, power_level = ?
        WHERE session_id = ?
    ''', (json.dumps(powers), updated_evil_plan, power_level_after, session_id))
    conn.commit()
    conn.close()

def get_villain_profile(session_id):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM villain_profile WHERE session_id = ?", (session_id,))
    row = cursor.fetchone()
    conn.close()
    if row:
        result = dict(row)
        result['powers'] = json.loads(result['powers']) if result['powers'] else []
        return result
    return None

def save_chapter(chapter_data):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('''
        INSERT INTO chapters (
            session_id, chapter_number, incident, headline,
            new_power, power_level_after, panel_prompts, panel_images, panel_captions, next_options
        ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)
    ''', (
        chapter_data['session_id'],
        chapter_data['chapter_number'],
        chapter_data['incident'],
        chapter_data['headline'],
        chapter_data.get('new_power', ''),
        chapter_data['power_level_after'],
        json.dumps(chapter_data.get('panel_prompts', [])),
        json.dumps(chapter_data.get('panel_images', [])),
        json.dumps(chapter_data.get('panel_captions', [])),
        json.dumps(chapter_data.get('next_options', []))
    ))
    chapter_id = cursor.lastrowid
    conn.commit()
    conn.close()
    return chapter_id

def update_chapter_images(chapter_id, images):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute('''
        UPDATE chapters SET panel_images = ? WHERE id = ?
    ''', (json.dumps(images), chapter_id))
    conn.commit()
    conn.close()

def get_chapters(session_id):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("SELECT * FROM chapters WHERE session_id = ? ORDER BY chapter_number ASC", (session_id,))
    rows = cursor.fetchall()
    conn.close()
    
    results = []
    for row in rows:
        r = dict(row)
        r['panel_prompts'] = json.loads(r['panel_prompts']) if r['panel_prompts'] else []
        r['panel_images'] = json.loads(r['panel_images']) if r['panel_images'] else []
        r['panel_captions'] = json.loads(r['panel_captions']) if r['panel_captions'] else []
        r['next_options'] = json.loads(r['next_options']) if r.get('next_options') else []
        results.append(r)
    return results

def delete_session(session_id):
    conn = get_db()
    cursor = conn.cursor()
    cursor.execute("DELETE FROM chapters WHERE session_id = ?", (session_id,))
    cursor.execute("DELETE FROM villain_profile WHERE session_id = ?", (session_id,))
    conn.commit()
    conn.close()

init_db()
