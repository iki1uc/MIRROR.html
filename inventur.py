# inventur.py · Dateien prüfen, ADD nie DELETE, UNKNOWN statt FAIL
import os,sys
DATEIEN=["index.html","mirror.debug.html","mirror.html","id.html","mix.html","README.md"]
def main(pfad="."):
    for name in DATEIEN:
        p=os.path.join(pfad,name)
        print(name, os.path.getsize(p) if os.path.isfile(p) else "UNKNOWN fehlt")
if __name__=="__main__": main(sys.argv[1] if len(sys.argv)>1 else ".")
