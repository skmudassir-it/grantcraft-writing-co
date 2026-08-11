import json, os, time, urllib.request, urllib.error

KEY = open("/tmp/fal_key.txt").read().strip()
HDR = {"Authorization": f"Key {KEY}", "Content-Type": "application/json"}
BASE = "https://queue.fal.run/fal-ai/flux/dev"
OUT = "/root/sites/grantcraft-writing-co/public/images"
os.makedirs(OUT, exist_ok=True)

PROMPTS = {
    "hero.jpg": "Professional grant writer at a sunlit wooden desk, writing in a leather notebook beside a laptop, neatly stacked papers and a fountain pen, warm natural window light, deep emerald green and warm gold accents in room decor, elegant modern office with plants, shallow depth of field, photorealistic, no text, no words",
    "service-1.jpg": "Grant researcher examining documents with a magnifying glass at a bright desk, funder profile papers and a spreadsheet, warm natural light, emerald green and gold office accents, photorealistic, no text",
    "service-2.jpg": "Elegant close-up of hands writing a proposal with a fountain pen on premium paper, soft golden hour light, deep emerald green desk mat, shallow depth of field, photorealistic, no text",
    "service-3.jpg": "Editor reviewing a printed document with a red pencil, round glasses on the desk, warm reading lamp light, emerald and gold palette, photorealistic, no text",
    "service-4.jpg": "Project manager at a desk with a large wall calendar, progress charts and notebooks, bright modern office, warm natural light, emerald and gold accents, photorealistic, no text",
    "service-5.jpg": "Nonprofit strategist arranging colorful sticky notes on a glass planning board wall, warm office light, thoughtful atmosphere, emerald and gold tones, photorealistic, no text",
    "service-6.jpg": "Warm handshake between two professionals in an elegant bright office, suits, plants and gold-toned decor, soft natural light, photorealistic, no text",
    "service-7.jpg": "Financial specialist reviewing budget spreadsheets with a calculator at a tidy desk, glasses and a cup of coffee, warm light, emerald and gold palette, photorealistic, no text",
    "about.jpg": "Diverse team of three professionals collaborating around a wooden table with documents and a laptop in a bright modern office, warm natural light, emerald and gold accents, photorealistic, no text",
    "project-1.jpg": "Community garden with raised vegetable beds and a greenhouse in warm morning light, volunteers tending plants, lush greens and golden sunlight, photorealistic, no text",
    "project-2.jpg": "Bright children's reading corner in a community library, colorful bookshelves, a child reading, warm afternoon light, photorealistic, no text",
    "project-3.jpg": "Elegant performing arts theater interior with warm golden stage lights and deep red velvet seats, dramatic yet warm atmosphere, photorealistic, no text",
    "cta.jpg": "Elegant desk scene with a fountain pen resting on a bound proposal document, a cup of coffee and a green plant, golden hour window light, emerald and gold palette, photorealistic, no text",
    "og.jpg": "Wide view of a bright modern writing studio office with a large window, desks with documents, deep emerald green and warm gold interior accents, soft morning light, photorealistic, no text",
    "pricing.jpg": "Professional consultant reviewing a pricing proposal folder at a bright desk with a calculator and coffee, warm natural light, emerald and gold palette, photorealistic, no text",
    "services.jpg": "Stack of neatly bound grant proposal documents with a fountain pen and a small gold seal on a warm wooden desk, soft window light, emerald and gold tones, photorealistic, no text",
}

def post(url, body):
    req = urllib.request.Request(url, data=json.dumps(body).encode(), headers=HDR, method="POST")
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())

def get(url):
    req = urllib.request.Request(url, headers=HDR)
    with urllib.request.urlopen(req, timeout=60) as r:
        return json.loads(r.read().decode())

def download(url, path):
    req = urllib.request.Request(url, headers={"User-Agent": "Mozilla/5.0"})
    with urllib.request.urlopen(req, timeout=180) as r, open(path, "wb") as f:
        f.write(r.read())

jobs = {}
for name, prompt in PROMPTS.items():
    if os.path.exists(os.path.join(OUT, name)):
        print("skip (exists)", name, flush=True)
        continue
    try:
        resp = post(BASE, {"prompt": prompt, "image_size": "landscape_16_9"})
        jobs[name] = (resp.get("status_url"), resp.get("response_url"))
        print("submitted", name, flush=True)
    except Exception as e:
        print("SUBMIT_FAILED", name, repr(e), flush=True)
    time.sleep(1)

deadline = time.time() + 900
pending = set(jobs)
while pending and time.time() < deadline:
    for name in list(pending):
        status_url, response_url = jobs[name]
        try:
            st = get(status_url)
            status = st.get("status")
            if status == "COMPLETED":
                result = get(response_url) if response_url else st
                imgs = result.get("images") or []
                if imgs:
                    download(imgs[0]["url"], os.path.join(OUT, name))
                    print("downloaded", name, flush=True)
                    pending.discard(name)
                else:
                    print("NO_IMAGES", name, str(result)[:300], flush=True)
                    pending.discard(name)
            elif status in ("FAILED", "CANCELLED") or st.get("error"):
                print("FAILED", name, str(st)[:300], flush=True)
                pending.discard(name)
        except Exception as e:
            print("POLL_ERROR", name, repr(e), flush=True)
        time.sleep(3)
    time.sleep(2)

print("ALL_DONE remaining:", sorted(pending), flush=True)
