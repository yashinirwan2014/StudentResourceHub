import os
import shutil
import subprocess
import tempfile
from pathlib import Path

from flask import Flask, flash, redirect, render_template, request, send_file, url_for
from werkzeug.utils import secure_filename

app = Flask(__name__)
app.secret_key = os.environ.get("SECRET_KEY", "change-this-before-deployment")
app.config["MAX_CONTENT_LENGTH"] = 50 * 1024 * 1024

ALLOWED_EXTENSIONS = {"mp3", "wav", "m4a", "aac", "flac", "ogg", "opus", "wma", "webm"}


def allowed_file(filename):
    return "." in filename and filename.rsplit(".", 1)[1].lower() in ALLOWED_EXTENSIONS


@app.route("/", methods=["GET", "POST"])
def home():
    if request.method == "POST":
        uploaded_file = request.files.get("audio_file")

        if uploaded_file is None or uploaded_file.filename == "":
            flash("Choose an audio file first.")
            return redirect(url_for("home"))

        original_name = secure_filename(uploaded_file.filename)
        if not allowed_file(original_name):
            flash("This file type is not supported. Choose a common audio file.")
            return redirect(url_for("home"))

        temp_folder = tempfile.mkdtemp(prefix="audio_converter_")
        input_path = Path(temp_folder) / original_name
        output_path = Path(temp_folder) / "converted_320kbps.mp3"
        uploaded_file.save(input_path)

        command = [
            "ffmpeg", "-y", "-i", str(input_path), "-vn",
            "-codec:a", "libmp3lame", "-b:a", "320k",
            str(output_path)
        ]

        try:
            result = subprocess.run(
                command, capture_output=True, text=True, timeout=180, check=False
            )
            if result.returncode != 0 or not output_path.exists():
                shutil.rmtree(temp_folder, ignore_errors=True)
                flash("The file could not be converted. Try another audio file.")
                return redirect(url_for("home"))

            response = send_file(
                output_path,
                as_attachment=True,
                download_name=f"{Path(original_name).stem}_320kbps.mp3",
                mimetype="audio/mpeg"
            )
            response.call_on_close(lambda: shutil.rmtree(temp_folder, ignore_errors=True))
            return response

        except FileNotFoundError:
            shutil.rmtree(temp_folder, ignore_errors=True)
            flash("The audio converter is not installed on the server yet.")
            return redirect(url_for("home"))
        except subprocess.TimeoutExpired:
            shutil.rmtree(temp_folder, ignore_errors=True)
            flash("Conversion took too long. Try a smaller file.")
            return redirect(url_for("home"))

    return render_template("index.html")


@app.errorhandler(413)
def file_too_large(error):
    flash("The file is too large. The maximum upload size is 50 MB.")
    return redirect(url_for("home"))


if __name__ == "__main__":
    app.run(host="127.0.0.1", port=5000, debug=False)
