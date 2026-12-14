# Model lab

Send one message to many AI models, under different instructions, and compare the answers side by side.
This is the bench [Immensity](https://immensity.com) uses to see how a model responds before we give it a job.
The hosted copy is at [immensity.com/lab](https://immensity.com/lab/).

## Run it on your computer

You need Python 3, which macOS and most Linux machines already have.

```bash
git clone https://github.com/Immensity-Group/model-lab.git
cd model-lab
python3 -m http.server 8000 --bind 127.0.0.1
```

Then open http://127.0.0.1:8000. Add an Anthropic key for Claude, an OpenRouter key for everything else, or both.
Running locally, the page can remember your keys in this browser if you tick "Remember on this computer".

## Where your key goes

- The page calls `api.anthropic.com` and `openrouter.ai` straight from your browser. There is no server of ours in between.
- Its Content-Security-Policy (top of `index.html`) lets it load scripts, styles and fonts from this folder only, and talk
  to those two providers only. A model answer cannot make it call anywhere else.
- Model answers are parsed as markdown and cleaned with DOMPurify before they are shown.
- On immensity.com your key, conversations, instructions and job stay in the tab's memory only: reload and they are gone. Other pages of a website share its browser storage, so the hosted copy keeps nothing there.
- Use a key with a spending limit, and delete it when you are done.

## What is in here

| File | What it does |
|---|---|
| `index.html` | The page, and its Content-Security-Policy |
| `lab.js` | Models, instructions, the calls to Anthropic and OpenRouter, conversations, compare |
| `lab.css`, `theme.js` | The look, and Day or Night |
| `demo.json` | The test shown at the top of the page. "Download this conversation" in the lab writes the same shape |
| `vendor/` | [marked](https://github.com/markedjs/marked) 12.0.2 and [DOMPurify](https://github.com/cure53/DOMPurify) 3.5.1, with their licences |
| `assets/` | Fonts (Public Sans and Newsreader, SIL Open Font License) and the Immensity mark |

## How a run works

Each model gets one system prompt: the instructions you ticked, then the job description, then a line saying the message
comes from its manager. Your message is the user turn. Follow-ups go to every model, each in its own thread.

Claude models can search and fetch pages as many times as they need (up to 5 of each per turn). Models on OpenRouter get
one batch of up to 5 web results before they answer. So research questions are not quite like for like.

Prices are OpenRouter's public list, per million tokens. Web search is billed on top.
