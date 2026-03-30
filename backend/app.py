from flask import Flask, request, jsonify
from flask_cors import CORS
import threading
from dotenv import load_dotenv

load_dotenv()

from db import save_chapter, get_villain_profile, get_chapters, delete_session
from villain import generate_chapter
from manga import generate_all_panels

app = Flask(__name__)
CORS(app)

progress_dict = {}

@app.route('/api/incident', methods=['POST'])
def api_incident():
    data = request.json
    session_id = data.get('session_id')
    incident = data.get('incident')
    style = data.get('style')

    if not session_id or not incident:
        return jsonify({"error": "Missing session_id or incident"}), 400

    # PREVENT PREMATURE "DONE" POLL
    progress_dict[session_id] = {
        "current_panel": 0,
        "total_panels": 5, 
        "status": "text_generating"
    }

    try:
        # Generate story via Text AI
        chapter_data, profile_data = generate_chapter(session_id, incident, style)
        
        chapter_id = save_chapter(chapter_data)
        
        print("Chapter data received from gemini text model:", chapter_data)

        progress_dict[session_id] = {
            "current_panel": 0,
            "total_panels": len(chapter_data['panel_prompts']),
            "status": "generating"
        }

        # Background generation
        thread = threading.Thread(
            target=generate_all_panels,
            args=(chapter_id, chapter_data['panel_prompts'], profile_data['art_style'], profile_data['villain_name'], progress_dict, session_id)
        )
        thread.start()

        return jsonify({
            "chapter": chapter_data,
            "villain_profile": profile_data,
            "is_first_chapter": chapter_data['chapter_number'] == 1
        }), 200

    except Exception as e:
        print("Error processing incident:", e)
        return jsonify({"error": str(e)}), 500

@app.route('/api/progress/<session_id>', methods=['GET'])
def api_progress(session_id):
    progress = progress_dict.get(session_id, {"status": "unknown"})
    return jsonify(progress), 200

@app.route('/api/profile/<session_id>', methods=['GET'])
def api_profile(session_id):
    profile = get_villain_profile(session_id)
    if not profile:
        return jsonify({"error": "Profile not found"}), 404

    chapters = get_chapters(session_id)
    return jsonify({
        "villain_profile": profile,
        "chapters": chapters
    }), 200

@app.route('/api/reset/<session_id>', methods=['DELETE'])
def api_reset(session_id):
    delete_session(session_id)
    if session_id in progress_dict:
        del progress_dict[session_id]
    return jsonify({"success": True}), 200

if __name__ == '__main__':
    app.run(debug=True, port=5000)
