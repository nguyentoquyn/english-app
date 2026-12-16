"""Run with piper-tts 1.9.2 and the VCTK medium ONNX file outside the project."""
import sys,json,wave,hashlib,pathlib
import onnxruntime as ort
from piper_tts import PiperVoice,SynthesisConfig
path=pathlib.Path(sys.argv[1])
settings=ort.SessionOptions()
settings.intra_op_num_threads=3
original=ort.InferenceSession
ort.InferenceSession=lambda *a,**kw: original(*a,**{**kw,"sess_options":settings})
voice=PiperVoice.load(path)
ids=json.loads(path.with_suffix(".onnx.json").read_text(encoding="utf8"))["speaker_id_map"]
speakers=["p225","p374","p303","p254","p326","p316"]
for i,item in enumerate(json.load(open("data/audio/international.json",encoding="utf8"))):
    text=item["say"]
    f=pathlib.Path("data/audio")/(hashlib.sha256(text.encode()).hexdigest()+".wav")
    if f.exists():continue
    studio=i>=162
    with wave.open(str(f)+".part","wb") as wav:
        wav.setparams((1,2,22050,0,"NONE",""))
        for j,line in enumerate(text.splitlines()):
            speaker=speakers[(i+(1 if line.startswith("Option ") else j%2))%6]
            if studio:
                is_choice=line.startswith("(")
                if is_choice:
                    line=line[1]+". "+line[4:]
                role=(1 if is_choice else j%2)
                speaker=speakers[(i+role)%6]
            speed=[1.24,1.32,1.29,1.34,1.26,1.31][speakers.index(speaker)] if studio else 1.28
            cfg=SynthesisConfig(speaker_id=ids[speaker],length_scale=speed,noise_scale=.36 if studio else .333,noise_w_scale=.43 if studio else .4)
            for chunk in voice.synthesize(line,syn_config=cfg):
                wav.writeframes(chunk.audio_int16_bytes)
                wav.writeframes(bytes(5400 if studio else 8200))
            wav.writeframes(bytes((30000 if is_choice else 9000 if j%2 else 6700) if studio else (17000 if line.startswith("Option ") else 6400)))
    pathlib.Path(str(f)+".part").replace(f)
    if i%10==0:print(i,flush=True)