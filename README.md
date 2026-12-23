# StudentResourceHub

StudentResourceHub contains simple study-resource pages made with basic HTML.

## Static website

1. `index.html` is the home page.
2. `resources.html` contains a table of learning resources.

The pages use basic HTML elements such as headings, paragraphs, lists, links, tables and forms. They contain no JavaScript and can be opened directly in a browser or hosted with GitHub Pages.

## Audio to MP3 converter

The `audio-converter/` folder contains a separate small website. It accepts audio files uploaded by the user and converts them to MP3 at 320 kbps using Python, Flask and FFmpeg. It does not download or extract audio from YouTube.

This converter needs a Python web server and FFmpeg, so it cannot run on GitHub Pages. See `audio-converter/README.md` for local setup and deployment instructions.
