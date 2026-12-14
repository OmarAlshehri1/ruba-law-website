"""High-confidence local credential pattern scan; never print matched values."""
import subprocess,re,json,os
from pathlib import Path
root=Path(__file__).resolve().parents[1]
patterns={'private-key':re.compile(rb'-----BEGIN (?:RSA |EC |OPENSSH )?PRIVATE KEY-----'),'aws-access-key':re.compile(rb'\bAKIA[A-Z0-9]{16}\b'),'github-token':re.compile(rb'\bgh[pousr]_[A-Za-z0-9]{30,}\b'),'google-api-key':re.compile(rb'\bAIza[0-9A-Za-z_-]{35}\b'),'stripe-secret':re.compile(rb'\bsk_live_[0-9a-zA-Z]{20,}\b')}
findings=[];objects=subprocess.check_output(['git','rev-list','--objects','--all'],cwd=root,text=True).splitlines();scanned=0
for row in objects:
 oid,_,path=row.partition(' ')
 if not path:continue
 if subprocess.check_output(['git','cat-file','-t',oid],cwd=root,text=True).strip()!='blob':continue
 data=subprocess.check_output(['git','cat-file','blob',oid],cwd=root);scanned+=1
 for label,pattern in patterns.items():
  if pattern.search(data):findings.append({'path':path,'object':oid,'pattern':label})
# Include current tracked/new source files before committing without reading ignored environment files.
for p in root.rglob('*'):
 if not p.is_file() or any(part in ['node_modules','.git','.next','test-results','playwright-report'] for part in p.relative_to(root).parts) or p.name.startswith('.env') and p.name!='.env.example':continue
 if p.stat().st_size>5000000:continue
 for label,pattern in patterns.items():
  if pattern.search(p.read_bytes()):findings.append({'path':str(p.relative_to(root)),'pattern':label,'scope':'working-source'})
out=Path(os.environ.get('RUBA_REVIEW_OUTPUT',str(root.parent/'ruba-law-phase-05-production-readiness/evidence')))/'secret-audit.json';out.parent.mkdir(parents=True,exist_ok=True);out.write_text(json.dumps({'gitBlobsScanned':scanned,'findings':findings,'limitations':'High-confidence patterns only, not a guarantee that no secret exists. Matched values are never printed. Ignored environment files are not included in artifacts. No credentials required by this application.'},indent=2));print({'gitBlobsScanned':scanned,'findings':len(findings)})
raise SystemExit(bool(findings))
