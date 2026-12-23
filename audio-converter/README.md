# Audio to MP3 Converter

A small website that converts audio files uploaded by the user into MP3 at a constant 320 kbps bitrate.

## Features

- Upload a supported audio file.
- Convert it to MP3 using FFmpeg.
- Download the converted file.
- No JavaScript is used in the webpage.
- Upload limit: 50 MB.

## Supported input formats

MP3, WAV, M4A, AAC, FLAC, OGG, OPUS, WMA and WEBM.

## Run locally

1. Install Python.
2. Install FFmpeg and make sure the `ffmpeg` command is available.
3. Open this folder in a terminal.
4. Install the Python packages:

```
pip install -r requirements.txt
```

5. Start the website:

```
python app.py
```

6. Open `http://127.0.0.1:5000` in a browser.

## Deployment

The included Render configuration uses the Python web service and the FFmpeg package listed in `apt.txt`. Set a private `SECRET_KEY` environment variable when deploying.

## Responsible use

Upload only audio you created, own, or have permission to convert. This tool does not accept YouTube links or extract audio from YouTube. Converting a low-bitrate source to 320 kbps does not restore lost audio quality.
