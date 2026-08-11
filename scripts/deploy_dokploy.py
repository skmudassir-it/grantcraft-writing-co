import json, os, sys, urllib.request, urllib.error

env = {}
for line in open(os.path.expanduser("~/.hermes/.env")):
    line = line.strip()
    if line and not line.startswith("#") and "=" in line:
        k, v = line.split("=", 1)
        env[k.strip()] = v.strip().strip('"').strip("'")
key = env.get("DOKPLOY_API_KEY", "")
if not key:
    print("NO DOKPLOY KEY"); sys.exit(1)
BASE = "http://127.0.0.1:3000/api"

def call(endpoint, payload):
    req = urllib.request.Request(
        BASE + "/" + endpoint,
        data=json.dumps(payload).encode(),
        headers={"Content-Type": "application/json", "X-API-Key": key},
        method="POST",
    )
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            body = r.read().decode()
            return r.status, (json.loads(body) if body.strip() else {})
    except urllib.error.HTTPError as e:
        body = e.read().decode()
        try:
            return e.code, (json.loads(body) if body.strip() else {})
        except Exception:
            return e.code, {"raw": body[:300]}
    except Exception as e:
        return -1, {"raw": str(e)[:300]}

def d(resp):
    return resp if isinstance(resp, dict) else {}

# 1. project
st, r = call("project.create", {"name": "grantcraft-writing-co", "description": "GrantCraft Writing Co."})
proj = d(r)
projectId = None
envId = None
if isinstance(proj.get("project"), dict):
    projectId = proj["project"].get("projectId")
    envId = proj["project"].get("environmentId")
if not projectId:
    projectId = proj.get("projectId")
if not envId:
    envId = proj.get("environmentId") or (proj.get("environment") or {}).get("environmentId")
if not projectId:
    st2, r2 = call("project.all", {})
    for pr in d(r2).get("projects") or []:
        if pr.get("name") == "grantcraft-writing-co":
            projectId = pr.get("projectId")
            envs = pr.get("environments") or []
            if envs:
                envId = envs[0].get("environmentId")
            break
print("project.create:", st, "projectId:", projectId, "envId:", envId)

# 2. application
st, r = call("application.create", {
    "name": "GrantCraft Writing Co.",
    "appName": "grantcraft-writing-co",
    "environmentId": envId,
})
app = d(r)
applicationId = app.get("applicationId") or (app.get("application") or {}).get("applicationId")
if not applicationId:
    st2, r2 = call("application.all", {})
    for a in d(r2).get("applications") or []:
        if a.get("appName") == "grantcraft-writing-co":
            applicationId = a.get("applicationId")
            break
print("application.create:", st, "applicationId:", applicationId)

if not applicationId:
    print("FATAL: no applicationId"); sys.exit(2)

# 3. build type
st, r = call("application.saveBuildType", {
    "applicationId": applicationId, "buildType": "nixpacks", "dockerfile": None,
    "dockerContextPath": None, "dockerBuildStage": None, "herokuVersion": None,
    "railpackVersion": None,
})
print("saveBuildType:", st)

# 4. git provider
st, r = call("application.saveGitProvider", {
    "applicationId": applicationId,
    "customGitUrl": "https://github.com/skmudassir-it/grantcraft-writing-co.git",
    "customGitBranch": "main",
    "customGitBuildPath": "/",
    "watchPaths": None,
    "enableSubmodules": False,
    "customGitSSHKeyId": None,
})
print("saveGitProvider:", st)

# 5. environment
st, r = call("application.saveEnvironment", {
    "applicationId": applicationId, "env": "", "buildArgs": None,
    "buildSecrets": None, "createEnvFile": True,
})
print("saveEnvironment:", st)

# 6. domain
st, r = call("domain.create", {
    "host": "grantcraft-writing-co.amsitservices.com",
    "https": True,
    "certificateType": "letsencrypt",
    "applicationId": applicationId,
    "port": 3000,
    "domainType": "application",
    "stripPath": False,
})
print("domain.create:", st, json.dumps(d(r))[:200])

# 7. deploy
st, r = call("application.deploy", {"applicationId": applicationId})
print("deploy:", st, json.dumps(d(r))[:200])
print("APP_ID=" + str(applicationId))
